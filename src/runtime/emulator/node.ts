/** EmulatorRuntime with Node worker threads: CI and the content verifier run the browser's code path. */
import { nodeWorker } from "../node-worker.ts";
import type { EmulatorMetrics } from "../types.ts";
import { WorkerRuntime } from "../worker-runtime.ts";

const entry = new URL("./node.worker.ts", import.meta.url);

export function createNodeEmulatorRuntime(): WorkerRuntime<EmulatorMetrics> {
  return new WorkerRuntime<EmulatorMetrics>({ kind: "emulator", compileWorker: () => nodeWorker(entry, "compile"), runWorker: () => nodeWorker(entry, "run") });
}
