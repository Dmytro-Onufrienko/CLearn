import { compareOutput } from "@/src/judge/compare";
import type { Dictionary } from "@/src/i18n/dictionary";
import type { Fault, RunResult } from "@/src/runtime/types";

/** Why a run stopped, in the page's language (keys of Fault; UB kinds and crash details stay as reported). */
export function faultText(fault: Fault, t: Dictionary["lesson"]): string {
  switch (fault.type) {
    case "undefined-behavior": {
      const { kind, file, line } = fault.ub;
      return `${t.faults.undefinedBehavior}: ${kind}${file ? ` (${file}${line ? `:${line}` : ""})` : ""}`;
    }
    case "crash":
      return `${t.faults.crash}: ${fault.message}`;
    case "stack-overflow":
      return t.faults.stackOverflow;
    case "memory-limit":
      return t.faults.memoryLimit;
    case "work-limit":
    case "wall-limit":
      return t.faults.timeLimit;
    case "output-limit":
      return t.faults.outputLimit;
  }
}

/** What the lesson shows after a run: stdout is compared with the expected output (lines), stderr shown apart. */
export function describeRun(result: RunResult, stdin: string, expected: string, t: Dictionary["lesson"]) {
  const note = result.fault ? faultText(result.fault, t) : result.exitCode !== 0 ? `${t.exitCode}: ${result.exitCode}` : null;
  const matches = !result.fault && compareOutput({ kind: "lines" }, stdin, expected, result.stdout).ok;
  return { stdout: result.stdout, stderr: result.stderr, note, matches };
}
