/** LinuxRuntime with a Node worker thread: CI and the content verifier run the browser's code path. */
import { nodeWorker } from "../node-worker.ts";
import type { LinuxMetrics } from "../types.ts";
import { WorkerRuntime } from "../worker-runtime.ts";
import { LINUX_RUN_GRACE_MS } from "./vm.ts";

const entry = new URL("./node.worker.ts", import.meta.url);

export function createNodeLinuxRuntime(): WorkerRuntime<LinuxMetrics> {
  return new WorkerRuntime<LinuxMetrics>({ kind: "linux", compileWorker: () => nodeWorker(entry, null), runGraceMs: LINUX_RUN_GRACE_MS });
}
