// Course content collections (schemas and layout: src/content/schemas.ts; the shape of the tree is checked first by
// src/content/layout.ts). Built by scripts/build-content.ts, which fails on any problem; the app imports the result
// from "content-collections".
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineCollection, defineConfig, suppressDeprecatedWarnings, type Meta } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import ts from "typescript";
import { remarkLesson } from "./src/content/mdx/remark-lesson.ts";
import { codeBlocks, codeDifference, prerequisiteProblems, topicOf, withoutCode } from "./src/content/pairing.ts";
import { sectionProblems, structured } from "./src/content/statement-sections.ts";
import { errorExplanationsSchema, hintsSchema, lessonSchema, levelSchema, moduleSchema, ORDERED_NAME, quizSchema, referenceSchema, solutionNoteSchema, statementSchema, taskSchema } from "./src/content/schemas.ts";

const LEVELS = "content/levels";
// content-collections runs this file bundled into <base>/.content-collections/cache/; collection directories are
// relative to <base> (the folder of the config the build was started with).
const BASE = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const LOCALES = ["uk", "en"] as const;

// Every schema declares `content` itself; the warning is about schemas that do not.
suppressDeprecatedWarnings("implicitContentProperty");

/** Throws an error naming the file; scripts/build-content.ts prints it and fails the build. */
function fail(meta: Meta, message: string): never {
  throw new Error(`${LEVELS}/${meta.filePath}: ${message}`);
}

/** "01-basics/02-pointers" → [{ order: 1, slug: "basics" }, …] (names are checked by layout.ts). */
function ordered(meta: Meta, segments: string[]) {
  return segments.map((name) => {
    const match = ORDERED_NAME.exec(name);
    if (!match) fail(meta, `folder "${name}" must be named NN-slug`);
    return { order: Number(match[1]), slug: match[2]! };
  });
}

/** Locale from "lesson.uk.mdx" / "statement.en.md" (other names are rejected by layout.ts). */
const locale = (meta: Meta) => meta.fileName.split(".").at(-2) as (typeof LOCALES)[number];

/**
 * The en version must carry the same code as the uk one (FR-I18N-2); checked on the en file, so each difference
 * is reported once. `text` gives a document's markdown (or its sections). Returns the uk version.
 */
function checkPair<T extends { _meta: Meta }>(doc: T, all: T[], text: (d: T) => string | string[]): T | undefined {
  if (locale(doc._meta) !== "en") return undefined;
  const uk = all.find((d) => d._meta.directory === doc._meta.directory && locale(d._meta) === "uk");
  const difference = uk && codeDifference(text(uk), text(doc));
  if (difference) fail(doc._meta, difference);
  return uk;
}

/** level/module/topic/tasks/NN-task → ids and order. */
function taskPath(meta: Meta) {
  const parts = meta.directory.split("/");
  const [level, module, topic, task] = ordered(meta, [...parts.slice(0, 3), parts[4]!]);
  const topicId = `${level!.slug}/${module!.slug}/${topic!.slug}`;
  return { level: level!.slug, topic: topicId, slug: task!.slug, order: task!.order, id: `${topicId}/${task!.slug}` };
}

const levels = defineCollection({
  name: "levels",
  directory: LEVELS,
  include: "*/level.yaml",
  parser: "yaml",
  schema: levelSchema,
  transform: (level) => {
    const [own] = ordered(level._meta, [level._meta.directory]);
    return { ...level, order: own!.order, slug: own!.slug };
  },
});

const modules = defineCollection({
  name: "modules",
  directory: LEVELS,
  include: "*/*/module.yaml",
  parser: "yaml",
  schema: moduleSchema,
  transform: (module) => {
    const [level, own] = ordered(module._meta, module._meta.directory.split("/"));
    return { ...module, order: own!.order, slug: own!.slug, level: level!.slug, id: `${level!.slug}/${own!.slug}` };
  },
});

const lessons = defineCollection({
  name: "lessons",
  directory: LEVELS,
  include: "*/*/*/lesson.*.mdx",
  schema: lessonSchema,
  transform: async (lesson, context) => {
    const [level, module, topic] = ordered(lesson._meta, lesson._meta.directory.split("/"));
    const all = await context.collection.documents();
    const uk = checkPair(lesson, all, (d) => d.content);
    if (locale(lesson._meta) === "en") {
      for (const field of ["standard", "prerequisites", "kind"] as const) {
        if (uk && JSON.stringify(uk[field]) !== JSON.stringify(lesson[field])) fail(lesson._meta, `${field} differs from lesson.uk.mdx`);
      }
    } else {
      const topics = new Map(all.map((d) => topicOf(d._meta.directory)).map((t) => [t.id, t.position]));
      const problems = prerequisiteProblems(topicOf(lesson._meta.directory), lesson.prerequisites, topics);
      if (problems.length > 0) fail(lesson._meta, problems.join("; "));
    }
    // documents() gives the levels as parsed (before their transform): match by folder name.
    const levelDoc = context.documents(levels).find((l) => l._meta.directory === lesson._meta.directory.split("/")[0]);
    const runtime = levelDoc?.runtime ?? "wasm";
    if (runtime === "linux" && codeBlocks(lesson.content).some((b) => /^cpp\b/.test(b) && /\brun\b/.test(b.split("\n")[0]!) && !/\bruntime=/.test(b.split("\n")[0]!))) {
      fail(lesson._meta, "the Linux runtime compiles C only: a `cpp run` block in this level needs runtime=wasm");
    }
    if (runtime === "emulator" && !/<RealHardware[\s>]/.test(withoutCode(lesson.content))) {
      fail(lesson._meta, "lessons of an emulator level say what differs on a real chip in a <RealHardware> note (FR-LES-4)");
    }
    let body: string;
    try {
      const topics = new Set(all.map((d) => topicOf(d._meta.directory).id));
      body = await compileMDX(context, lesson, { remarkPlugins: [[remarkLesson, { locale: locale(lesson._meta), topics }]] });
    } catch (error) {
      fail(lesson._meta, `MDX does not compile: ${mdxError(error, join(BASE, LEVELS, lesson._meta.filePath), lesson.content)}`);
    }
    return {
      ...lesson,
      locale: locale(lesson._meta),
      level: level!.slug,
      module: `${level!.slug}/${module!.slug}`,
      topic: `${level!.slug}/${module!.slug}/${topic!.slug}`,
      order: topic!.order,
      runtime,
      fixture: levelDoc?.fixture ?? false,
      body,
    };
  },
});

/**
 * An MDX compile error as one readable line: without esbuild's wrapping, and with line numbers of the file (MDX
 * counts from the end of the front matter).
 */
function mdxError(error: unknown, file: string, content: string): string {
  const raw = readFileSync(file, "utf8");
  const offset = raw.slice(0, raw.lastIndexOf(content)).split("\n").length - 1;
  const lines = String(error instanceof Error ? error.message : error)
    .replace(/Build failed with \d+ errors?:/, "")
    .replace(/\s*\[plugin [^\]]+\]/g, "")
    .split("\n")
    .map((line) => line.trim().replace(/^Error: /, ""))
    .filter((line) => line && !line.includes("_mdx_bundler_entry_point"))
    .map((line) => line.replace(/\bline (\d+)\b/g, (_, n: string) => `line ${Number(n) + offset}`).replace(/^(\d+):(\d+): /, (_, l: string, c: string) => `line ${Number(l) + offset}, column ${c}: `));
  return [...new Set(lines)].join("; ");
}

/** Relative paths of all files under `dir` (dot files skipped). */
function filesIn(dir: string, prefix = ""): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => !name.startsWith("."))
    .flatMap((name) => (statSync(join(dir, name)).isDirectory() ? filesIn(join(dir, name), `${prefix}${name}/`) : [`${prefix}${name}`]));
}

type TaskShape = { kind: string; files: string[]; comparator: { kind: string }; complexity?: unknown };

/** The task folder's files against task.yaml (texts have their own collections; layout.ts checked the names). */
function checkTaskFiles(meta: Meta, task: TaskShape) {
  const dir = join(BASE, LEVELS, meta.directory);
  const has = (path: string) => existsSync(join(dir, path));
  const missing = (path: string, why: string) => fail(meta, `missing ${path} (${why})`);
  for (const text of ["statement", "hints", "solution-note"]) {
    for (const lang of LOCALES) if (!has(`${text}.${lang}.md`)) missing(`${text}.${lang}.md`, "every text exists in both languages");
  }
  const editable = [...task.files].sort();
  for (const folder of ["starter", "reference"]) {
    const found = filesIn(join(dir, folder)).sort();
    if (found.join("\n") !== editable.join("\n")) fail(meta, `${folder}/ must hold exactly the editable files (${editable.join(", ")}), found: ${found.join(", ") || "nothing"}`);
  }
  const wrong = filesIn(join(dir, "wrong"));
  if (wrong.length === 0) missing("wrong/<variant>/", "at least one deliberately wrong solution, FR-TSK-2");
  for (const path of wrong) {
    const file = path.split("/").slice(1).join("/");
    if (!task.files.includes(file)) fail(meta, `wrong/${path}: a wrong solution is wrong/<variant>/<one of the editable files: ${task.files.join(", ")}>`);
  }
  // hidden/: compiled with the learner's files, never shown (a function task's harness); provided/: shown read-only.
  const hidden = filesIn(join(dir, "hidden"));
  const provided = filesIn(join(dir, "provided"));
  for (const path of [...hidden, ...provided]) if (task.files.includes(path)) fail(meta, `${path} is editable and cannot also be a task file`);
  if (hidden.some((h) => provided.includes(h))) fail(meta, "a file cannot be both in hidden/ and provided/");
  if (task.kind === "function" && !hidden.some((f) => f.endsWith(".c") || f.endsWith(".cpp"))) {
    missing("hidden/<harness>.c", "function tasks call the learner's code from a hidden harness");
  }
  if (task.complexity && !has("gen.ts")) missing("gen.ts", "complexity is measured on generated inputs");
  if (!task.complexity && has("gen.ts")) fail(meta, "gen.ts is only used with complexity");
  if (task.comparator.kind === "custom" && !has("checker.ts")) missing("checker.ts", "comparator: custom");
  if (task.comparator.kind !== "custom" && has("checker.ts")) fail(meta, "checker.ts is only used with comparator: custom");
  if (task.kind !== "embedded" && has("checks.ts")) fail(meta, "checks.ts is only for kind: embedded (observations of the emulator)");

  const tests = { visible: [] as string[], hidden: [] as string[] };
  for (const group of ["visible", "hidden"] as const) {
    const files = filesIn(join(dir, "tests", group));
    for (const file of files) {
      const match = /^([^/]+)\.(in|out)$/.exec(file);
      if (!match) fail(meta, `tests/${group}/${file}: test files are NAME.in and NAME.out`);
      const other = `${match[1]}.${match[2] === "in" ? "out" : "in"}`;
      if (!files.includes(other)) missing(`tests/${group}/${other}`, `pair of ${file}`);
      if (match[2] === "in") tests[group].push(match[1]!);
    }
    if (tests[group].length === 0) missing(`tests/${group}/*.in + *.out`, `at least one ${group} test`);
    tests[group].sort();
  }
  const extra = filesIn(join(dir, "tests")).filter((f) => !/^(visible|hidden)\//.test(f));
  if (extra.length > 0) fail(meta, `tests/ holds only visible/ and hidden/, found: ${extra.join(", ")}`);

  // Everything the task page needs to judge in the browser (src/content/task.ts).
  const read = (path: string) => readFileSync(join(dir, path), "utf8");
  const files = (folder: string, names: string[]) => names.map((path) => ({ path, content: read(`${folder}/${path}`) }));
  const testCases = (group: "visible" | "hidden") => tests[group].map((name) => ({ name, input: read(`tests/${group}/${name}.in`), expected: read(`tests/${group}/${name}.out`), hidden: group === "hidden" }));
  return {
    starter: files("starter", task.files),
    // Shown only after an accepted submit; the platform has one user, so it is not kept off the page (plan §3.1).
    reference: files("reference", task.files),
    // Deliberately wrong solutions (FR-TSK-2): each variant replaces some editable files; scripts/verify-content.ts
    // checks that every one is rejected.
    wrong: Object.entries(Object.groupBy(wrong, (path) => path.split("/")[0]!)).map(([variant, paths]) => ({
      variant,
      files: paths!.map((path) => ({ path: path.split("/").slice(1).join("/"), content: read(`wrong/${path}`) })),
    })),
    hidden: files("hidden", hidden),
    provided: files("provided", provided),
    tests: [...testCases("visible"), ...testCases("hidden")],
    generator: has("gen.ts") ? script(meta, join(dir, "gen.ts")) : null,
    checker: has("checker.ts") ? script(meta, join(dir, "checker.ts")) : null,
    // Embedded: default export check(observations, test), optional named export board(test) (src/judge/judge.ts).
    checks: has("checks.ts") ? script(meta, join(dir, "checks.ts")) : null,
  };
}

/** gen.ts / checker.ts → CommonJS JavaScript run by the task page (`export default` becomes exports.default). */
function script(meta: Meta, file: string): string {
  const { outputText, diagnostics } = ts.transpileModule(readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }, reportDiagnostics: true });
  if (diagnostics?.length) fail(meta, `${file.split("/").pop()}: ${ts.flattenDiagnosticMessageText(diagnostics[0]!.messageText, " ")}`);
  if (!/exports\.default\s*=/.test(outputText)) fail(meta, `${file.split("/").pop()} must have a default export`);
  return outputText;
}

const tasks = defineCollection({
  name: "tasks",
  directory: LEVELS,
  include: "*/*/*/tasks/*/task.yaml",
  parser: "yaml",
  schema: taskSchema,
  transform: (task, context) => {
    const path = taskPath(task._meta);
    const runtime = context.documents(levels).find((l) => ORDERED_NAME.exec(l._meta.directory)?.[2] === path.level)?.runtime;
    // Where the code runs decides what a task can be (spec §10, FR-TSK-1, FR-MET-2).
    if (runtime === "emulator" && task.kind !== "embedded") fail(task._meta, "tasks of an emulator level are kind: embedded");
    if (runtime !== "emulator" && task.kind === "embedded") fail(task._meta, `kind: embedded needs an emulator level (this level runs on ${runtime})`);
    if (runtime === "wasm" && !task.complexity) fail(task._meta, "tasks of a wasm level declare complexity (generator sizes and ideal classes)");
    if (runtime === "linux" && task.complexity) fail(task._meta, "linux tasks are not graded on complexity (plan §2.4)");
    return { ...task, ...path, ...checkTaskFiles(task._meta, task) };
  },
});

const statements = defineCollection({
  name: "statements",
  directory: LEVELS,
  include: "*/*/*/tasks/*/statement.*.md",
  schema: statementSchema,
  transform: async (doc, context) => {
    checkPair(doc, await context.collection.documents(), (d) => d.content);
    const sections = structured(doc.content);
    if (sections) {
      const task = context.documents(tasks).find((t) => t._meta.directory === doc._meta.directory);
      const problems = sectionProblems(doc.content, task?.kind ?? "stdin", locale(doc._meta));
      if (problems.length > 0) fail(doc._meta, problems.join("; "));
    }
    return { ...doc, locale: locale(doc._meta), task: taskPath(doc._meta).id, sections, body: await compileMDX(context, doc) };
  },
});

const hints = defineCollection({
  name: "hints",
  directory: LEVELS,
  include: "*/*/*/tasks/*/hints.*.md",
  schema: hintsSchema,
  transform: async (doc, context) => {
    checkPair(doc, await context.collection.documents(), (d) => d.hints.map((h) => h.body));
    const hints = await Promise.all(doc.hints.map(async (h, i) => ({ title: h.title, body: await compileMDX(context, { _meta: { ...doc._meta, filePath: `${doc._meta.filePath}#${i}` }, content: h.body }) })));
    return { ...doc, hints, locale: locale(doc._meta), task: taskPath(doc._meta).id };
  },
});

const solutionNotes = defineCollection({
  name: "solutionNotes",
  directory: LEVELS,
  include: "*/*/*/tasks/*/solution-note.*.md",
  schema: solutionNoteSchema,
  transform: async (doc, context) => {
    checkPair(doc, await context.collection.documents(), (d) => d.content);
    return { ...doc, locale: locale(doc._meta), task: taskPath(doc._meta).id, body: await compileMDX(context, doc) };
  },
});

const quizzes = defineCollection({
  name: "quizzes",
  directory: LEVELS,
  include: "*/*/*/quiz.yaml",
  parser: "yaml",
  schema: quizSchema,
  transform: (quiz) => ({ ...quiz, topic: topicOf(quiz._meta.directory).id }),
});

const errorExplanations = defineCollection({
  name: "errorExplanations",
  directory: "content/errors",
  include: "*.yaml",
  parser: "yaml",
  schema: errorExplanationsSchema,
});

const reference = defineCollection({
  name: "reference",
  directory: "content/reference",
  include: "*.yaml",
  parser: "yaml",
  schema: referenceSchema,
});

export default defineConfig({ content: [levels, modules, lessons, quizzes, tasks, statements, hints, solutionNotes, errorExplanations, reference] });
