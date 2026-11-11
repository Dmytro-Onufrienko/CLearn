/** EmulatorRuntime with browser Web Workers. Call only in the browser, on levels 6–7. */
import type { EmulatorMetrics } from "../types.ts";
import { IDLE_UNLOAD_MS, WorkerRuntime, type WorkerLike } from "../worker-runtime.ts";

// The literal `new Worker(new URL("…", import.meta.url))` form lets the bundler find the worker entries.
export function createEmulatorRuntime(): WorkerRuntime<EmulatorMetrics> {
  return new WorkerRuntime<EmulatorMetrics>({
    kind: "emulator",
    compileWorker: () => new Worker(new URL("./compile.worker.ts", import.meta.url), { type: "module" }) as unknown as WorkerLike,
    runWorker: () => new Worker(new URL("./run.worker.ts", import.meta.url), { type: "module" }) as unknown as WorkerLike,
    idleUnloadMs: IDLE_UNLOAD_MS,
  });
}
