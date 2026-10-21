/**
 * Message handler of the Linux worker (one VM machine compiles and runs; protocol: src/runtime/worker-runtime.ts).
 * Shared by the browser entry (linux.worker.ts) and the Node adapter (node.worker.ts). The machine (v86, its
 * module, the saved state) is loaded on the first message of any type; "progress" reports the state download.
 */
import type { CompileRequest, RunRequest } from "../types.ts";
import type { WorkerScope } from "../wasm/serve.ts";
import { compileLinux, runLinux, type Machine } from "./vm.ts";

type Message =
  | { id: number; type: "load" }
  | { id: number; type: "compile"; request: CompileRequest }
  | { id: number; type: "run"; artifact: number; program?: Uint8Array; request: RunRequest };

export function serveLinux(scope: WorkerScope, load: (onProgress: (loaded: number, total: number) => void) => Promise<Machine>): void {
  let machine: Promise<Machine> | undefined;
  let current: { artifact: number; program: Uint8Array } | undefined;
  (scope as { onmessage: ((event: { data: Message }) => void) | null }).onmessage = async ({ data }) => {
    const { id } = data;
    try {
      // Kept before loading: the runtime counts the program as delivered even if this load fails.
      if (data.type === "run" && data.program) current = { artifact: data.artifact, program: data.program };
      machine ??= load((loaded, total) => scope.postMessage({ id, type: "progress", loaded, total }));
      machine.catch(() => (machine = undefined));
      const ready = await machine;
      if (data.type === "load") return scope.postMessage({ id, type: "done" });
      if (data.type === "compile") {
        const result = await compileLinux(ready, data.request);
        return scope.postMessage({ id, type: "done", result }, result.ok ? [result.artifact.data.buffer as ArrayBuffer] : []);
      }
      if (current?.artifact !== data.artifact) throw new Error("the Linux worker does not hold this program");
      const result = await runLinux(ready, current.program, data.request, () => scope.postMessage({ id, type: "started" }));
      scope.postMessage({ id, type: "done", result });
    } catch (error) {
      scope.postMessage({ id, type: "error", message: error instanceof Error ? error.message : String(error) });
    }
  };
}
