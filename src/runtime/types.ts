/**
 * The contract between the UI / judge and every code runtime (constitution §5.1).
 * UI and the task system depend only on these types, never on a concrete runtime.
 *
 * Runtimes:
 * - "wasm": C/C++ compiled to WebAssembly, run in a Web Worker (levels 1–5, 9).
 * - "emulator": C compiled for Cortex-M0, run on the emulated STM32F072 (levels 6–7).
 * - "linux": C compiled with tcc inside a Linux VM in the browser (level 8).
 */

export type Language = "c" | "cpp";

/** Standards clang accepts in `-std=` (the wasm compiler); tasks choose theirs from these. */
export const C_STANDARDS = ["c89", "c90", "c99", "c11", "c17", "c18", "c23", "gnu89", "gnu99", "gnu11", "gnu17", "gnu23"] as const;
export const CPP_STANDARDS = ["c++98", "c++03", "c++11", "c++14", "c++17", "c++20", "c++23", "gnu++11", "gnu++14", "gnu++17", "gnu++20", "gnu++23"] as const;

/** Value passed as `-std=`, e.g. "c89", "c17", "c23", "c++20". Allowed values are listed per task. */
export type LanguageStandard = string;

export type OptimizationLevel = "O0" | "O1" | "O2" | "O3" | "Os";

/**
 * One file of the program. `path` is relative ("main.c", "lib/list.h"); each segment starts with a letter
 * or digit, then letters, digits, `_`, `-`, `.` (see validateSourceFiles). Paths are unique ignoring case.
 * Compiled: `.c`, `.cpp`, and on the emulator `.s`; included: `.h`, `.hpp`; the emulator links with `.ld`.
 * The language comes from `CompileRequest.language` (passed as `-x c` / `-x c++`), not from the extension.
 */
export type SourceFile = { path: string; content: string };

export type CompileRequest = {
  /**
   * The whole program as the task defines it: the user's files plus task files (e.g. the hidden
   * `harness.c` of a function task, or an editable startup file / linker script in level 6).
   * The runtime adds its own support files (malloc accounting, sanitizer handlers) under the reserved
   * folder `__clearn/`, which no valid source path can reach, so they cannot be replaced by accident.
   * The emulator's default `startup.c` and `link.ld` are used only when `files` has no file at that exact path.
   */
  files: SourceFile[];
  language: Language;
  std: LanguageStandard;
  optimization: OptimizationLevel;
};

export type Diagnostic = {
  /** Absent for driver and linker messages that name no source location. */
  file?: string;
  /** 1-based. */
  line?: number;
  /** 1-based, in bytes as the compiler counts them; absent when the compiler gives none (tcc). */
  column?: number;
  severity: "error" | "warning" | "note";
  message: string;
  /** Warning option that produced it, e.g. "-Wunused-variable". */
  flag?: string;
};

export type RuntimeKind = Metrics["kind"];

/**
 * Compiled program, opaque to the UI. `data` is a wasm module (wasm) or an ELF image (emulator, linux).
 * Plain data so it can be stored and re-run; runtimes copy `data` before transferring it to a worker.
 */
export type Artifact = { readonly kind: RuntimeKind; readonly data: Uint8Array };

/**
 * `ok: false` covers compile and link errors, a linker crash caused by the program (e.g. a reserved name),
 * and a compiler stopped by the caller's time limit.
 * `log` is the raw compiler output (toolchain noise removed), shown next to the parsed diagnostics.
 */
export type CompileResult =
  | { ok: true; artifact: Artifact; diagnostics: Diagnostic[]; log: string }
  | { ok: false; diagnostics: Diagnostic[]; log: string };

/**
 * Hard limits for one run, applied to the whole run (also when metrics cover only a measured region);
 * the runtime reports which one stopped the program.
 * - `work`: deterministic budget. wasm: work units (plan §2.2); emulator: CPU cycles; linux: ignored.
 * - `memoryBytes`: wasm: live heap; emulator and linux: ignored (the chip's RAM is fixed and the emulator
 *   reports a stack running into static data as `stack-overflow`; level 8 tasks check behavior, not memory, and a
 *   fixed 64 MiB address-space cap keeps a program from exhausting the VM).
 * - `outputBytes`: stdout + stderr together.
 * - `wallMs`: backstop against hangs; the worker (wasm, emulator) or the program (linux, `timeout` in the VM)
 *   is killed.
 */
export type Limits = {
  work: number;
  memoryBytes: number;
  outputBytes: number;
  wallMs: number;
};

/** Limits when a task sets none, and for lesson examples. */
export const DEFAULT_LIMITS: Limits = { work: 1e9, memoryBytes: 64 << 20, outputBytes: 1 << 20, wallMs: 10_000 };

/** Throws unless every limit is a positive number (Infinity allowed: no limit). */
export function checkLimits(limits: Limits): void {
  for (const key of ["work", "memoryBytes", "outputBytes", "wallMs"] as const) {
    if (!(limits[key] > 0)) throw new Error(`limits.${key} must be a positive number`);
  }
}

/** stdin is encoded as UTF-8; stdout/stderr are decoded as UTF-8 (invalid bytes become U+FFFD). */
export type RunRequest = {
  stdin: string;
  limits: Limits;
  /**
   * Function tasks: metrics cover only the region the hidden harness marks around the call (first begin ..
   * last end). Off for everything else, so user code cannot shrink its own metrics with the markers.
   */
  measureRegion?: boolean;
  /** Emulator only: what happens on the board while the program runs (src/runtime/emulator/run.ts). */
  board?: { buttonPresses?: { at: number; until: number }[]; adc?: Record<number, number[]>; temperature?: number };
};

/**
 * Stable keys, translated by the UI. The wasm support code (src/runtime/wasm/support.ts) reports them
 * by their index in this list, so only append: never reorder or remove.
 */
export const UNDEFINED_BEHAVIOR_KINDS = [
  "signed-integer-overflow",
  /** Division or remainder by zero, or INT_MIN / -1. */
  "division-overflow",
  "shift-out-of-bounds",
  "array-index-out-of-bounds",
  "pointer-overflow",
  "null-pointer-access",
  "invalid-value",
  "builtin-unreachable-reached",
  "missing-return",
  "vla-bound-not-positive",
  "float-cast-overflow",
  "null-argument",
  "null-return",
  "alignment-assumption",
  "invalid-builtin-use",
  /** Write just past or just before a heap block, found by canaries on free() or at exit (no AddressSanitizer in the browser). */
  "heap-buffer-overflow",
  /** Never emitted on wasm (clang has no -fsanitize=function there); kept for index stability. */
  "function-type-mismatch",
  "double-free",
  /** free() of a pointer that malloc did not return. */
  "invalid-free",
  "misaligned-access",
  /** Access through a pointer to an object too small for the accessed type (a buffer overflow). */
  "access-outside-object",
] as const;

export type UndefinedBehaviorKind = (typeof UNDEFINED_BEHAVIOR_KINDS)[number];

/** Undefined behavior detected at run time, pointing at the user's source when known. */
export type UndefinedBehavior = {
  kind: UndefinedBehaviorKind;
  file?: string;
  line?: number;
  column?: number;
};

/**
 * Why a program did not finish normally. The judge maps a run to a verdict:
 *
 * | Outcome                                              | Verdict |
 * |------------------------------------------------------|---------|
 * | `memory-limit`                                       | MLE     |
 * | `work-limit`, `wall-limit`                           | TLE     |
 * | `work-limit` on an embedded task meant to run forever | normal end; judged by its observations |
 * | any other fault, or `exitCode` ≠ 0 without a fault   | RE      |
 * | exit code 0, output accepted / rejected by checker   | AC / WA |
 *
 * `output-limit` has no own verdict in spec §7.2 and is RE with its own message.
 * Runtime-specific cases: an emulated core sleeping in `wfi` with no wake-up source, a HardFault or a
 * lockup is a `crash` with an explanatory message.
 */
export type Fault =
  | { type: "undefined-behavior"; ub: UndefinedBehavior }
  | { type: "stack-overflow" }
  /** Invalid memory access, a WebAssembly trap, abort(), failed assert(), HardFault, a fatal signal. */
  | { type: "crash"; message: string }
  | { type: "memory-limit" }
  | { type: "work-limit" }
  | { type: "wall-limit" }
  | { type: "output-limit" };

/**
 * When the program marks a measured region (function tasks: the harness marks the call, plan §2.2),
 * `work`, `heapPeakBytes` and `stackPeakBytes` cover only that region; otherwise the whole run.
 */
export type WasmMetrics = {
  kind: "wasm";
  /** Deterministic work units (function entries + loop iterations + bulk-memory bytes / 16). */
  work: number;
  heapPeakBytes: number;
  stackPeakBytes: number;
  /** Reference only: noisy in the browser. */
  wallMs: number;
};

export type EmulatorMetrics = {
  kind: "emulator";
  cycles: number;
  flashBytes: number;
  /** Static RAM (.data + .bss); stack is reported separately. */
  ramBytes: number;
  stackPeakBytes: number;
};

export type LinuxMetrics = {
  kind: "linux";
  maxRssBytes: number;
  wallMs: number;
};

export type Metrics = WasmMetrics | EmulatorMetrics | LinuxMetrics;

export type RunResult<M extends Metrics = Metrics> = {
  stdout: string;
  stderr: string;
  /** Process exit code; always null when `fault` is set (a fault replaces the exit status). */
  exitCode: number | null;
  fault: Fault | null;
  /** Measured up to the moment the program stopped; null after `wall-limit` (the run was killed) or when a crash left no measurements. */
  metrics: M | null;
  /** Emulator only: UART text per port, pin timeline, exception counts (src/runtime/emulator/run.ts). */
  observations?: {
    uart: Record<string, string>;
    pins: { cycle: number; pin: string; level: 0 | 1 }[];
    pinsTruncated: boolean;
    interrupts: Record<number, number>;
    can: { cycle: number; direction: "tx" | "rx"; id: number; extended: boolean; rtr: boolean; data: number[] }[];
  };
};

export type Verdict = "AC" | "WA" | "CE" | "RE" | "MLE" | "TLE";

/**
 * Lifecycle: `load()` is idempotent (concurrent callers share one load); `compile()` and `run()` load on
 * first use. Calls are queued and run one at a time. `dispose()` terminates the workers and rejects
 * pending calls. Promises reject only when the runtime itself fails (download, toolchain crash).
 */
export interface Runtime<M extends Metrics = Metrics> {
  readonly kind: M["kind"];
  load(onProgress?: (loadedBytes: number, totalBytes: number) => void): Promise<void>;
  compile(request: CompileRequest): Promise<CompileResult>;
  /** Failures of the user's program are reported in the result (`fault`, `exitCode`), never as rejections. */
  run(artifact: Artifact, request: RunRequest): Promise<RunResult<M>>;
  dispose(): void;
}

const SEGMENT = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;

/**
 * Checks paths of user and task files: relative, each segment starting with a letter or digit (so no
 * `..`, dotfiles, reserved `__clearn/`, or names a compiler would read as flags like `-o`), unique
 * ignoring case, and no file used as a folder. Returns a problem description, or null when valid.
 */
export function validateSourceFiles(files: readonly SourceFile[]): string | null {
  const seen = new Set<string>();
  for (const { path } of files) {
    if (path.length > 128 || !path.split("/").every((part) => SEGMENT.test(part))) return `invalid path: ${path}`;
    const key = path.toLowerCase();
    if (seen.has(key)) return `duplicate path: ${path}`;
    seen.add(key);
  }
  for (const key of seen) {
    const parts = key.split("/");
    for (let i = 1; i < parts.length; i++) {
      if (seen.has(parts.slice(0, i).join("/"))) return `path used as both file and folder: ${parts.slice(0, i).join("/")}`;
    }
  }
  return null;
}
