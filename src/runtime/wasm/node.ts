/** WasmRuntime with Node worker threads: CI and the content verifier run the browser's code path. */
import { Worker } from "node:worker_threads";
import { WasmRuntime, type WorkerLike } from "./runtime.ts";

function nodeWorker(role: "compile" | "run"): WorkerLike {
  const worker = new Worker(new URL("./node.worker.ts", import.meta.url), { workerData: role });
  let terminated = false;
  const like: WorkerLike = {
    onmessage: null,
    onerror: null,
    postMessage: (message, transfer) => worker.postMessage(message, transfer as never),
    terminate: () => {
      terminated = true;
      void worker.terminate();
    },
  };
  worker.on("message", (data) => like.onmessage?.({ data }));
  worker.on("error", (error) => like.onerror?.(error));
  // A thread can also end without an error event (process.exit, a fatal V8 error); `exit` follows every terminate too.
  worker.on("exit", (code) => terminated || like.onerror?.(new Error(`worker exited with code ${code}`)));
  return like;
}

export function createNodeWasmRuntime(options: { compileTimeLimitMs?: number } = {}): WasmRuntime {
  return new WasmRuntime({ ...options, compileWorker: () => nodeWorker("compile"), runWorker: () => nodeWorker("run") });
}
