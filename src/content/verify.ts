/**
 * Content verifier (G3-11, plan §3.4, NFR-5). Runs every lesson program and every task the way the site does
 * (WasmRuntime / LinuxRuntime through their Node adapters) and, on Linux CI, natively with gcc and clang under
 * AddressSanitizer + UBSan (`native`; macOS sandboxes hang sanitized programs):
 * - a lesson `run` block prints its `output` block;
 * - a task's reference passes every test (Judge, submit mode) with the declared complexity classes;
 * - every wrong/<variant> is rejected.
 * Items whose content, runtimes and verifier did not change since the last pass are skipped (`cacheFile`).
 * Emulator items wait for Gate 6.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { compareOutput, type Checker, type Comparator } from "../judge/compare.ts";
import { judge } from "../judge/judge.ts";
import { RUNTIME_ASSETS } from "../runtime/assets.ts";
import { createNodeEmulatorRuntime } from "../runtime/emulator/node.ts";
import { createNodeLinuxRuntime } from "../runtime/linux/node.ts";
import { DEFAULT_LIMITS, type Runtime, type SourceFile } from "../runtime/types.ts";
import { createNodeWasmRuntime } from "../runtime/wasm/node.ts";
import { judgeTask, loadScript } from "../task/judging.ts";
import type { TaskData } from "./task.ts";
import { codeBlocks } from "./pairing.ts";

type Lesson = { topic: string; locale: string; content: string; runtime: "wasm" | "emulator" | "linux"; standard?: string; _meta: { filePath: string } };
type QuizText = string | { uk: string; en: string };
type Quiz = { topic: string; _meta: { filePath: string }; questions: { kind: string; code?: string; run: boolean; options: { text: QuizText; correct: boolean }[]; answers: string[] }[] };
export type VerifyOptions = { generated: string; native: boolean; cacheFile?: string; log?: (line: string) => void };

/** A lesson's complete programs: ```c run (```stdin)? ```output. */
export function lessonPrograms(content: string) {
  const blocks = codeBlocks(content).map((b) => ({ info: b.slice(0, b.indexOf("\n")), body: b.slice(b.indexOf("\n") + 1) }));
  const programs: { lang: "c" | "cpp"; std?: string; runtime?: string; code: string; stdin: string; expected: string }[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const [lang, ...meta] = blocks[i]!.info.split(/\s+/);
    if ((lang !== "c" && lang !== "cpp") || !meta.includes("run")) continue;
    const option = (key: string) => meta.find((m) => m.startsWith(`${key}=`))?.slice(key.length + 1);
    const code = blocks[i]!.body;
    const stdin = blocks[i + 1]?.info === "stdin" ? blocks[++i]!.body : "";
    const expected = blocks[i + 1]?.info === "output" ? blocks[++i]!.body : "";
    programs.push({ lang, std: option("std"), runtime: option("runtime"), code, stdin, expected });
  }
  return programs;
}

const hash = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 16);

/**
 * Oldest native compilers that know all of C23 the course uses (`constexpr` objects, `<stdckdint.h>`, digit
 * separators, `__STDC_VERSION__ == 202311L`). Older ones fail C23 lessons with errors that look like content bugs.
 */
const MIN_NATIVE = { gcc: 14, clang: 19 } as const;

/**
 * Native compilers to check with: `CLEARN_CC` / `CLEARN_CXX` (space-separated, e.g. "gcc-14 clang-19") or gcc and
 * clang from PATH; one per distinct compiler (gcc may be clang in disguise). Each entry has its `--version` line.
 */
function nativeCompilers(cpp: boolean): { cc: string; version: string }[] {
  const listed = (cpp ? process.env.CLEARN_CXX : process.env.CLEARN_CC)?.trim();
  const found = new Map<string, string>();
  for (const cc of listed ? listed.split(/\s+/) : cpp ? ["g++", "clang++"] : ["gcc", "clang"]) {
    const result = spawnSync(cc, ["--version"], { encoding: "utf8" });
    if (result.status === 0 && !found.has(result.stdout.split("\n")[0]!)) found.set(result.stdout.split("\n")[0]!, cc);
  }
  return [...found].map(([version, cc]) => ({ cc, version }));
}

/** A problem when a native compiler is older than MIN_NATIVE, with what to install instead. */
export function nativeTooOld({ cc, version }: { cc: string; version: string }): string | null {
  const family = /clang/i.test(version) ? "clang" : "gcc";
  const major = Number(/\s(\d+)\.\d+(?:\.\d+)?/.exec(version)?.[1] ?? NaN);
  if (!(major < MIN_NATIVE[family])) return null;
  return `native ${cc} is ${family} ${major}; C23 content needs ${family} ≥ ${MIN_NATIVE[family]}. Install a newer one and point CLEARN_CC / CLEARN_CXX at it (e.g. "gcc-14 clang-19"), or run with --no-native`;
}

/** `-std=c23` / `gnu23` on compilers that know C23 only by its draft name (GCC 13: `c2x`). */
const draftStd = new Map<string, boolean>();
function nativeStd(cc: string, std: string): string {
  if (!/23$/.test(std)) return std;
  if (!draftStd.has(cc)) draftStd.set(cc, spawnSync(cc, [`-std=${std}`, "-x", "c", "-E", "-"], { input: "", encoding: "utf8" }).status !== 0);
  return draftStd.get(cc) ? std.replace(/23$/, "2x") : std;
}

/** Compiles `files` natively with sanitizers and returns a runner, or a compile error. */
function nativeBuild(cc: string, files: SourceFile[], std: string, cpp: boolean, posix: boolean): { run: (stdin: string) => { stdout: string; problem: string | null } } | { error: string } {
  const dir = mkdtempSync(join(tmpdir(), "clearn-native-"));
  for (const f of files) {
    mkdirSync(dirname(join(dir, f.path)), { recursive: true });
    writeFileSync(join(dir, f.path), f.content);
  }
  // The function-task region markers are a no-op natively.
  // Macros, not functions: `inline` does not exist in C89/C90.
  writeFileSync(join(dir, "clearn.h"), "#pragma once\n#define clearn_measure_begin() ((void)0)\n#define clearn_measure_end() ((void)0)\n");
  const sources = files.map((f) => f.path).filter((p) => (cpp ? /\.(c|cpp)$/ : /\.c$/).test(p));
  const flags = [`-std=${nativeStd(cc, std)}`, "-Wall", "-Wextra", ...(std.startsWith("gnu") ? [] : ["-Wpedantic"]), "-fsanitize=address,undefined", "-fno-sanitize-recover=all", "-g", `-I${dir}`,
    // musl in the Linux runtime exposes POSIX and GNU declarations by default; glibc hides them under strict -std=.
    ...(posix ? ["-D_GNU_SOURCE", "-pthread"] : []), "-x", cpp ? "c++" : "c"];
  const compile = spawnSync(cc, [...flags, ...sources, "-o", "program", "-lm"], { cwd: dir, encoding: "utf8" });
  if (compile.status !== 0) {
    rmSync(dir, { recursive: true, force: true });
    return { error: `${cc}: ${compile.stderr.trim().split("\n").slice(0, 5).join(" | ")}` };
  }
  return {
    run(stdin) {
      // Each run starts in an empty directory, like the browser's fresh file system: files never leak between tests.
      const cwd = mkdtempSync(join(tmpdir(), "clearn-run-"));
      const run = spawnSync(join(dir, "program"), { cwd, input: stdin, encoding: "utf8", timeout: 10_000, env: { ...process.env, ASAN_OPTIONS: "detect_leaks=1" } });
      rmSync(cwd, { recursive: true, force: true });
      const problem = run.error ? String(run.error) : run.status !== 0 ? `exit ${run.status ?? run.signal}: ${run.stderr.trim().split("\n").slice(0, 3).join(" | ")}` : null;
      return { stdout: run.stdout, problem };
    },
  };
}

export async function verifyContent({ generated, native, cacheFile, log = () => {} }: VerifyOptions): Promise<string[]> {
  const load = async <T>(name: string) => ((await import(pathToFileURL(join(generated, `${name}.js`)).href)) as { default: T }).default;
  const [lessons, tasks, quizzes] = [await load<Lesson[]>("allLessons"), await load<TaskData[]>("allTasks"), await load<Quiz[]>("allQuizzes")];
  const problems: string[] = [];
  const cache: Record<string, true> = cacheFile && existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};
  const compilers = native ? { c: nativeCompilers(false), cpp: nativeCompilers(true) } : { c: [], cpp: [] };
  const tooOld = [...compilers.c, ...compilers.cpp].map(nativeTooOld).filter((p): p is string => p !== null);
  if (tooOld.length > 0) return tooOld;
  // Bump the verifier part of the key whenever the checks themselves change. Compiler versions are part of it too.
  const environment = { verifier: 4, native, runtimes: RUNTIME_ASSETS, compilers };
  const linuxImage = existsSync(join(dirname(dirname(generated)), "public", "rt", "linux", RUNTIME_ASSETS.linux.version));
  const runtimes: Record<"wasm" | "linux" | "emulator", Runtime | null> = { wasm: createNodeWasmRuntime(), linux: linuxImage ? createNodeLinuxRuntime() : null, emulator: createNodeEmulatorRuntime() };

  try {
    for (const lesson of lessons.filter((l) => l.locale === "uk")) {
      for (const [n, program] of lessonPrograms(lesson.content).entries()) {
        const where = `content/levels/${lesson._meta.filePath} (program ${n + 1})`;
        const runtimeKind = (program.runtime ?? lesson.runtime) as "wasm" | "emulator" | "linux";
        const std = program.std ?? (program.lang === "cpp" ? "c++17" : lesson.standard && !lesson.standard.includes("++") ? lesson.standard : "c17");
        const key = hash({ program, std, runtimeKind, environment });
        if (cache[key]) continue;
        const runtime = runtimes[runtimeKind];
        if (!runtime) {
          log(`skipped (Linux image not published): ${where}`);
          continue;
        }
        const failed = problems.length;
        const files = [{ path: `main.${program.lang}`, content: program.code }];
        const compiled = await runtime.compile({ files, language: program.lang, std, optimization: "O1" });
        if (!compiled.ok) problems.push(`${where}: does not compile: ${compiled.log.split("\n")[0]}`);
        else {
          const run = await runtime.run(compiled.artifact, { stdin: program.stdin, limits: DEFAULT_LIMITS });
          if (run.fault || run.exitCode !== 0) problems.push(`${where}: ${run.fault ? JSON.stringify(run.fault) : `exit ${run.exitCode}`}`);
          else if (!compareOutput({ kind: "lines" }, program.stdin, program.expected, run.stdout).ok) problems.push(`${where}: prints ${JSON.stringify(run.stdout)}, the output block says ${JSON.stringify(program.expected)}`);
        }
        if (native && runtimeKind !== "emulator") {
          for (const { cc } of compilers[program.lang]) {
            const build = nativeBuild(cc, files, std, program.lang === "cpp", runtimeKind === "linux");
            if ("error" in build) problems.push(`${where}: ${build.error}`);
            else {
              const { stdout, problem } = build.run(program.stdin);
              if (problem) problems.push(`${where}: ${cc}: ${problem}`);
              else if (!compareOutput({ kind: "lines" }, program.stdin, program.expected, stdout).ok) problems.push(`${where}: ${cc} prints ${JSON.stringify(stdout)}`);
            }
          }
        }
        if (problems.length === failed) cache[key] = true;
        log(`${problems.length === failed ? "ok" : "FAILED"}: ${where}`);
      }
    }

    // "What does this print?" questions (quiz.yaml, run: true): the correct answer must be the program's output.
    for (const quiz of quizzes) {
      const lesson = lessons.find((l) => l.topic === quiz.topic && l.locale === "uk");
      for (const [n, q] of quiz.questions.entries()) {
        if (!q.run || !q.code || !lesson) continue;
        const where = `content/levels/${quiz._meta.filePath} (question ${n + 1})`;
        const correct = q.options.find((o) => o.correct)?.text;
        const expected = q.kind === "answer" ? q.answers[0]! : typeof correct === "string" ? correct : correct!.uk;
        if (typeof correct === "object" && correct.uk !== correct.en) problems.push(`${where}: the correct option of a run question is program output, give it as one string`);
        const cpp = (lesson.standard ?? "").includes("++");
        const std = lesson.standard ?? "c17";
        const runtime = runtimes[lesson.runtime];
        const key = hash({ quiz: q, std, runtime: lesson.runtime, environment });
        if (cache[key]) continue;
        if (!runtime) {
          log(`skipped (Linux image not published): ${where}`);
          continue;
        }
        const failed = problems.length;
        const compiled = await runtime.compile({ files: [{ path: cpp ? "main.cpp" : "main.c", content: q.code }], language: cpp ? "cpp" : "c", std, optimization: "O1" });
        if (!compiled.ok) problems.push(`${where}: does not compile: ${compiled.log.split("\n")[0]}`);
        else {
          const run = await runtime.run(compiled.artifact, { stdin: "", limits: DEFAULT_LIMITS });
          if (run.fault || run.exitCode !== 0) problems.push(`${where}: ${run.fault ? JSON.stringify(run.fault) : `exit ${run.exitCode}`}`);
          else if (run.stdout.trim() !== expected.trim()) problems.push(`${where}: prints ${JSON.stringify(run.stdout)}, the correct answer says ${JSON.stringify(expected)}`);
        }
        if (problems.length === failed) cache[key] = true;
        log(`${problems.length === failed ? "ok" : "FAILED"}: ${where}`);
      }
    }

    for (const task of tasks) {
      const where = `content/levels/${task._meta.directory}`;
      const runtimeKind = lessons.find((l) => l.topic === task.topic)?.runtime ?? "wasm";
      const key = hash({ task, environment });
      if (cache[key]) continue;
      const runtime = runtimes[runtimeKind];
      if (!runtime) {
        log(`skipped (Linux image not published): ${where}`);
        continue;
      }
      const failed = problems.length;
      const std = task.std.default;
      const jt = judgeTask(task, runtime, std, () => {});
      let reference: Awaited<ReturnType<typeof judge>>;
      try {
        reference = await judge(runtime, jt, task.reference, "submit");
      } catch (error) {
        problems.push(`${where}: ${error instanceof Error ? error.message : String(error)}`);
        continue;
      }
      if (reference.verdict !== "AC") {
        const failing = "tests" in reference ? reference.tests.find((t) => t.verdict !== "AC") : undefined;
        problems.push(`${where}: the reference gets ${reference.verdict}${failing ? ` on test ${task.tests[failing.index]!.name} (${task.tests[failing.index]!.hidden ? "hidden" : "visible"})` : ""}${"failedSize" in reference && reference.failedSize ? ` at n = ${reference.failedSize.n}` : ""}`);
      } else if (task.complexity && "complexity" in reference) {
        const measured = reference.complexity;
        if (!measured) problems.push(`${where}: the reference finished fewer than 5 generator sizes`);
        else {
          for (const axis of ["time", "memory"] as const) {
            const got = measured[axis].class;
            if (got !== task.complexity[axis]) problems.push(`${where}: declared ${axis} ${task.complexity[axis]}, the reference measures ${got ?? `between ${measured[axis].nearest.join(" and ")}`}`);
          }
        }
      }
      for (const wrong of task.wrong) {
        const files = task.reference.map((f) => wrong.files.find((w) => w.path === f.path) ?? f);
        const result = await judge(runtime, { ...jt, complexity: undefined }, files, "submit");
        if (result.verdict === "AC") problems.push(`${where}: wrong/${wrong.variant} passes every test; add a test that rejects it`);
      }
      if (native && task.kind !== "embedded") {
        const comparator: Comparator = task.comparator.kind === "custom" ? { kind: "custom", check: loadScript<Checker>(task.checker!) } : (task.comparator as Comparator);
        for (const { cc } of compilers[task.language]) {
          const build = nativeBuild(cc, [...task.reference, ...task.hidden, ...task.provided], std, task.language === "cpp", runtimeKind === "linux");
          if ("error" in build) {
            problems.push(`${where}: reference: ${build.error}`);
            continue;
          }
          for (const test of task.tests) {
            const { stdout, problem } = build.run(test.input);
            if (problem) problems.push(`${where}: reference, test ${test.name}: ${cc}: ${problem}`);
            else if (!compareOutput(comparator, test.input, test.expected, stdout).ok) problems.push(`${where}: reference, test ${test.name}: ${cc} gives a different output`);
          }
        }
      }
      if (problems.length === failed) cache[key] = true;
      log(`${problems.length === failed ? "ok" : "FAILED"}: ${where}`);
    }
  } finally {
    for (const runtime of Object.values(runtimes)) runtime?.dispose();
    if (cacheFile) {
      mkdirSync(dirname(cacheFile), { recursive: true });
      writeFileSync(cacheFile, JSON.stringify(cache));
    }
  }
  return problems;
}
