/**
 * Worker handlers of the emulator runtime (protocol: src/runtime/worker-runtime.ts), shared by the browser entries
 * and the Node adapter. The compiler worker loads the ARM toolchain and the vendor bundle (CMSIS, LL, picolibc).
 */
import type { CompileRequest, RunRequest } from "../types.ts";
import type { Toolchain } from "../wasm/compile.ts";
import type { WorkerScope } from "../wasm/serve.ts";
import { assembleArm, compileArm, type Sysroot } from "./compile.ts";
import { runEmulator } from "./run.ts";

type CompileMessage = { id: number; type: "load" } | { id: number; type: "compile"; request: CompileRequest } | { id: number; type: "assembly"; request: CompileRequest & { file: string } };
type RunMessage = { id: number; type: "run"; artifact: number; program?: Uint8Array; request: RunRequest };
const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** `{ path: { text } | { base64 } }` (copy-runtime-assets.ts) → file contents. */
export function unpackSysroot(bundle: Record<string, { text: string } | { base64: string }>): Sysroot {
  return Object.fromEntries(Object.entries(bundle).map(([path, file]) => [path, "text" in file ? file.text : Uint8Array.from(atob(file.base64), (c) => c.charCodeAt(0))]));
}

export function serveArmCompiler(scope: WorkerScope, load: (onProgress: (loaded: number, total: number) => void) => Promise<{ toolchain: Toolchain; sysroot: Sysroot }>) {
  let ready: ReturnType<typeof load> | undefined;
  (scope as { onmessage: ((event: { data: CompileMessage }) => void) | null }).onmessage = async ({ data }) => {
    const { id } = data;
    try {
      ready ??= load((loaded, total) => scope.postMessage({ id, type: "progress", loaded, total }));
      ready.catch(() => (ready = undefined));
      const { toolchain, sysroot } = await ready;
      if (data.type === "load") return scope.postMessage({ id, type: "done" });
      if (data.type === "assembly") return scope.postMessage({ id, type: "done", result: await assembleArm(toolchain, sysroot, data.request) });
      const result = await compileArm(toolchain, sysroot, data.request);
      scope.postMessage({ id, type: "done", result }, result.ok ? [result.artifact.data.buffer as ArrayBuffer] : []);
    } catch (error) {
      scope.postMessage({ id, type: "error", message: message(error) });
    }
  };
}

export function serveEmulator(scope: WorkerScope) {
  let current: { artifact: number; program: Uint8Array } | undefined;
  (scope as { onmessage: ((event: { data: RunMessage }) => void) | null }).onmessage = ({ data }) => {
    try {
      if (data.program) current = { artifact: data.artifact, program: data.program };
      if (current?.artifact !== data.artifact) throw new Error("the emulator worker does not hold this program");
      scope.postMessage({ id: data.id, type: "started" });
      scope.postMessage({ id: data.id, type: "done", result: runEmulator(current.program, data.request) });
    } catch (error) {
      scope.postMessage({ id: data.id, type: "error", message: message(error) });
    }
  };
}
