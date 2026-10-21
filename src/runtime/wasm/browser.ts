/** WasmRuntime with browser Web Workers. Call only in the browser (the UI creates one per page). */
import { WasmRuntime, type WorkerLike } from "./runtime.ts";

// The bundler finds worker entries only in the literal `new Worker(new URL("…", import.meta.url))` form.
// A Web Worker is a WorkerLike; its handler types are only wider (MessageEvent, ErrorEvent).
export function createWasmRuntime(): WasmRuntime {
  return new WasmRuntime({
    compileWorker: () => new Worker(new URL("./compile.worker.ts", import.meta.url), { type: "module" }) as unknown as WorkerLike,
    runWorker: () => new Worker(new URL("./run.worker.ts", import.meta.url), { type: "module" }) as unknown as WorkerLike,
  });
}
