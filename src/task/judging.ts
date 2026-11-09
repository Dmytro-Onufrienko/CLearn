/**
 * The Judge's task built from page data in the browser (G3-08): task scripts (gen.ts, checker.ts, transpiled by the
 * content build) are run here, and the expected output at each generator size comes from running the reference.
 */
import type { Checker, Comparator } from "../judge/compare";
import type { EmbeddedChecks, JudgeTask } from "../judge/judge";
import type { Runtime, SourceFile } from "../runtime/types";
import type { ClientTask as TaskData } from "../content/task";

/** Runs a transpiled task script (CommonJS) and returns its exports. */
export function loadModule<T>(code: string): T {
  const shim = { exports: {} as T };
  new Function("exports", "module", code)(shim.exports, shim);
  return shim.exports;
}

/** The default export of a task script. */
export const loadScript = <T>(code: string): T => loadModule<{ default: T }>(code).default;

/** Hidden task files go into the program, never into the editor; provided ones are shown read-only. */
export const taskFiles = (task: TaskData): SourceFile[] => [...task.hidden, ...task.provided];

export type IdealMemory = { bytes: number };

/**
 * `ideal` receives the reference's peak memory at the largest size (for "Ideal: … MB"). The reference is compiled
 * once per page and its outputs are cached per size.
 */
export function judgeTask(task: TaskData, runtime: Runtime, std: string, ideal: (memory: IdealMemory) => void): JudgeTask {
  const comparator: Comparator = task.comparator.kind === "custom" ? { kind: "custom", check: loadScript<Checker>(task.checker!) } : (task.comparator as Comparator);
  const checks = task.checks ? loadModule<{ default?: EmbeddedChecks["check"]; board?: EmbeddedChecks["board"] }>(task.checks) : null;
  const embedded: EmbeddedChecks | undefined = task.kind === "embedded" ? { forever: task.forever, check: checks?.default, board: checks?.board } : undefined;
  const base = { kind: task.kind === "function" ? "function" : "stdin", files: taskFiles(task), language: task.language, std, optimization: task.optimization, limits: task.limits, comparator, embedded } as const;
  if (!task.complexity || !task.generator) return { ...base, tests: task.tests };

  const generate = loadScript<(n: number) => string>(task.generator);
  let reference: Promise<Extract<Awaited<ReturnType<Runtime["compile"]>>, { ok: true }>> | null = null;
  const largest = Math.max(...task.complexity.sizes);
  return {
    ...base,
    tests: task.tests,
    complexity: {
      sizes: task.complexity.sizes,
      time: task.complexity.time,
      memory: task.complexity.memory,
      async generate(n) {
        const input = generate(n);
        reference ??= runtime.compile({ ...base, files: [...task.reference, ...base.files] }).then((r) => {
          if (!r.ok) throw new Error(`the reference solution does not compile: ${r.log}`);
          return r;
        });
        const run = await runtime.run((await reference).artifact, { stdin: input, limits: task.limits, measureRegion: task.kind === "function" });
        if (run.fault || run.exitCode !== 0) throw new Error(`the reference solution failed at n = ${n}`);
        if (n === largest && run.metrics?.kind === "wasm") ideal({ bytes: run.metrics.heapPeakBytes + run.metrics.stackPeakBytes });
        return { input, expected: run.stdout };
      },
    },
  };
}
