/**
 * WasmRuntime: the `Runtime` contract (types.ts) over two workers, one owning the compiler and one running
 * programs. Environment-agnostic: the browser passes Web Workers (browser.ts), CI passes Node worker threads
 * (node.ts); both run the handlers in serve.ts.
 *
 * - Calls are queued and run one at a time; `load()` is shared by concurrent callers and not queued.
 * - Compile time limit: the compiler worker is terminated and the call returns `ok: false`. The toolchain is
 *   loaded again (from the HTTP cache) on the next call.
 * - Wall-clock backstop: a run still going `limits.wallMs` after it started (the worker reports the start once
 *   the module is compiled, so worker start-up does not count) cannot be interrupted from inside its thread,
 *   so the run worker is terminated and the result is `wall-limit` (no output, no metrics). Start-up itself
 *   has its own generous limit; exceeding it is a runtime failure.
 * - Only the current worker's errors count: a late error from a replaced worker is ignored.
 * - A submit runs one program many times: the program's bytes go to the run worker once (per worker).
 * Not written with parameter properties or enums: plain Node runs this file (type stripping).
 */
import { checkLimits, type Artifact, type CompileRequest, type CompileResult, type RunRequest, type RunResult, type Runtime, type WasmMetrics } from "../types.ts";

/** What the runtime needs of a worker: a Web Worker satisfies it; node.ts adapts worker_threads. */
export type WorkerLike = {
  onmessage: ((event: { data: Reply }) => void) | null;
  onerror: ((event: unknown) => void) | null;
  postMessage(message: unknown, transfer?: Transferable[]): void;
  terminate(): void;
};

type Reply =
  | { id: number; type: "progress"; loaded: number; total: number }
  | { id: number; type: "started" }
  | { id: number; type: "done"; result?: unknown }
  | { id: number; type: "error"; message: string };

type Event = Exclude<Reply, { type: "done" | "error" }>;
type Pending = { resolve(value: unknown): void; reject(error: Error): void; onEvent?: (event: Event) => void };

export const COMPILE_TIME_LIMIT_MS = 30_000;
/** From posting a run to the worker's "started": spawning the worker and compiling the module. */
export const RUN_START_LIMIT_MS = 30_000;
/** setTimeout fires at once for delays above 2³¹ − 1 ms. */
const MAX_DELAY_MS = 2 ** 31 - 1;

/** One worker, created on first use and again after it is killed. */
class Channel {
  private readonly create: () => WorkerLike;
  private worker: WorkerLike | null = null;
  private readonly pending = new Map<number, Pending>();
  private nextId = 0;
  /** The program the run worker holds (cleared with the worker). */
  holds: number | null = null;

  constructor(create: () => WorkerLike) {
    this.create = create;
  }

  request<T>(message: object, transfer: Transferable[] = [], onEvent?: Pending["onEvent"]): Promise<T> {
    const worker = (this.worker ??= this.spawn());
    const id = this.nextId++;
    return new Promise<T>((resolve, reject) => {
      this.pending.set(id, { resolve: resolve as (value: unknown) => void, reject, onEvent });
      try {
        worker.postMessage({ ...message, id }, transfer);
      } catch (error) {
        // The worker's state (e.g. which program it holds) is unknown now: start over.
        this.kill(error instanceof Error ? error : new Error(String(error)));
      }
    });
  }

  /** Terminates the worker and rejects its pending requests. */
  kill(error: Error): void {
    this.worker?.terminate();
    this.worker = null;
    this.holds = null;
    for (const p of this.pending.values()) p.reject(error);
    this.pending.clear();
  }

  private spawn(): WorkerLike {
    const worker = this.create();
    worker.onmessage = ({ data }) => {
      const p = this.worker === worker ? this.pending.get(data.id) : undefined;
      if (!p) return;
      if (data.type !== "done" && data.type !== "error") return p.onEvent?.(data);
      this.pending.delete(data.id);
      if (data.type === "done") p.resolve(data.result);
      else p.reject(new Error(data.message));
    };
    worker.onerror = (event) => this.worker === worker && this.kill(new Error(`worker failed: ${event instanceof Error ? event.message : String((event as { message?: unknown })?.message ?? event)}`));
    return worker;
  }
}

/** Resolves to "timeout" after `ms`, unless `promise` settles first; `promise` is then left to fail quietly. */
async function within<T>(promise: Promise<T>, ms: number): Promise<T | "timeout"> {
  promise.catch(() => {});
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([promise, new Promise<"timeout">((resolve) => (timer = setTimeout(() => resolve("timeout"), Math.min(ms, MAX_DELAY_MS))))]);
  } finally {
    clearTimeout(timer);
  }
}

export type WasmRuntimeOptions = {
  compileWorker: () => WorkerLike;
  runWorker: () => WorkerLike;
  compileTimeLimitMs?: number;
  runStartLimitMs?: number;
};

export class WasmRuntime implements Runtime<WasmMetrics> {
  readonly kind = "wasm";
  private readonly compiler: Channel;
  private readonly runner: Channel;
  private readonly compileTimeLimitMs: number;
  private readonly runStartLimitMs: number;
  private loading: Promise<void> | undefined;
  /** Progress listeners of everyone waiting for the current load. */
  private readonly progress = new Set<(loadedBytes: number, totalBytes: number) => void>();
  private queue: Promise<unknown> = Promise.resolve();
  private disposed = false;
  private readonly artifacts = new WeakMap<Artifact, number>();
  private nextArtifact = 0;

  constructor(options: WasmRuntimeOptions) {
    this.compiler = new Channel(options.compileWorker);
    this.runner = new Channel(options.runWorker);
    this.compileTimeLimitMs = options.compileTimeLimitMs ?? COMPILE_TIME_LIMIT_MS;
    this.runStartLimitMs = options.runStartLimitMs ?? RUN_START_LIMIT_MS;
  }

  load(onProgress?: (loadedBytes: number, totalBytes: number) => void): Promise<void> {
    if (this.disposed) return Promise.reject(new Error("runtime disposed"));
    if (onProgress) this.progress.add(onProgress);
    if (!this.loading) {
      const loading = this.compiler.request<void>({ type: "load" }, [], (event) => {
        if (event.type === "progress") for (const listener of this.progress) listener(event.loaded, event.total);
      });
      this.loading = loading;
      loading.then(
        () => this.progress.clear(),
        () => {
          this.progress.clear();
          if (this.loading === loading) this.loading = undefined;
        },
      );
    }
    return this.loading;
  }

  compile(request: CompileRequest): Promise<CompileResult> {
    return this.enqueue(async () => {
      await this.load();
      if (this.disposed) throw new Error("runtime disposed");
      const result = await within(this.compiler.request<CompileResult>({ type: "compile", request }), this.compileTimeLimitMs);
      if (result !== "timeout") return result;
      this.compiler.kill(new Error("compile time limit"));
      this.loading = undefined;
      const message = `compilation took longer than ${this.compileTimeLimitMs / 1000} s and was stopped`;
      return { ok: false, diagnostics: [{ severity: "error", message }], log: message };
    });
  }

  run(artifact: Artifact, request: RunRequest): Promise<RunResult<WasmMetrics>> {
    if (artifact.kind !== "wasm") return Promise.reject(new Error(`not a wasm artifact: ${artifact.kind}`));
    try {
      checkLimits(request.limits);
    } catch (error) {
      return Promise.reject(error);
    }
    return this.enqueue(async () => {
      let number = this.artifacts.get(artifact);
      if (number === undefined) this.artifacts.set(artifact, (number = this.nextArtifact++));
      const message: Record<string, unknown> = { type: "run", artifact: number, request };
      const transfer: Transferable[] = [];
      if (this.runner.holds !== number) {
        const wasm = artifact.data.slice(); // the caller keeps its artifact; the copy is transferred
        message.wasm = wasm;
        transfer.push(wasm.buffer);
        this.runner.holds = number;
      }
      let started!: () => void;
      const start = new Promise<void>((resolve) => (started = resolve));
      const reply = this.runner.request<RunResult<WasmMetrics>>(message, transfer, (event) => event.type === "started" && started());
      if ((await within(Promise.race([start, reply]), this.runStartLimitMs)) === "timeout") {
        this.runner.kill(new Error("run worker did not start"));
        throw new Error(`the program did not start within ${this.runStartLimitMs / 1000} s`);
      }
      const result = await within(reply, request.limits.wallMs);
      if (result !== "timeout") return result;
      this.runner.kill(new Error("wall-clock limit"));
      return { stdout: "", stderr: "", exitCode: null, fault: { type: "wall-limit" }, metrics: null };
    });
  }

  dispose(): void {
    this.disposed = true;
    const error = new Error("runtime disposed");
    this.compiler.kill(error);
    this.runner.kill(error);
  }

  private enqueue<T>(call: () => Promise<T>): Promise<T> {
    const next = this.queue.then(() => {
      if (this.disposed) throw new Error("runtime disposed");
      return call();
    });
    this.queue = next.catch(() => {});
    return next;
  }
}
