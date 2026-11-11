/** LinuxRuntime with a browser Web Worker. Call only in the browser, on level 8 pages. */
import type { LinuxMetrics } from "../types.ts";
import { IDLE_UNLOAD_MS, WorkerRuntime, type WorkerLike } from "../worker-runtime.ts";
import { LINUX_RUN_GRACE_MS } from "./vm.ts";

// The literal `new Worker(new URL("…", import.meta.url))` form lets the bundler find the worker entry.
export function createLinuxRuntime(): WorkerRuntime<LinuxMetrics> {
  return new WorkerRuntime<LinuxMetrics>({
    kind: "linux",
    compileWorker: () => new Worker(new URL("./linux.worker.ts", import.meta.url), { type: "module" }) as unknown as WorkerLike,
    runGraceMs: LINUX_RUN_GRACE_MS,
    idleUnloadMs: IDLE_UNLOAD_MS,
  });
}
