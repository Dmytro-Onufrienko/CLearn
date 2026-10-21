/**
 * Web Worker that owns the clang toolchain. The toolchain is fetched lazily from /rt/clang/<version>/
 * (versioned, cached forever) on the first "load" or "compile" message.
 *
 * Protocol (one request at a time per id):
 *   → { id, type: "load" }                       ← { id, type: "progress", loaded, total }* then { id, type: "done" }
 *   → { id, type: "compile", request }           ← { id, type: "done", result: CompileResult }
 *   ← { id, type: "error", message } when the toolchain itself fails (download, crash).
 * The caller enforces the compile time limit by terminating this worker.
 * Progress goes to the request that started the download; a request arriving during it just waits.
 */
import { runtimeAssetUrl } from "../assets.ts";
import type { CompileRequest } from "../types.ts";
import { compileWasm, type Toolchain } from "./compile.ts";

type Request = { id: number; type: "load" } | { id: number; type: "compile"; request: CompileRequest };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<Request>) => void) | null;
  postMessage(message: unknown, transfer?: Transferable[]): void;
};

let toolchain: Promise<Toolchain> | undefined;
const PROGRESS_STEP = 1 << 20; // report about every MiB, not every chunk

function load(onProgress: (loaded: number, total: number) => void): Promise<Toolchain> {
  toolchain ??= (async () => {
    const url = `${runtimeAssetUrl("clang")}bundle.js`;
    const bundle = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url)) as { commands: Toolchain };
    // The toolchain downloads its wasm on the first command; run a trivial one to report progress now.
    let reported = -PROGRESS_STEP;
    await bundle.commands.clang(["--version"], {}, {
      stdout: null,
      fetchProgress: ({ doneLength, totalLength }) => {
        if (doneLength - reported < PROGRESS_STEP && doneLength < totalLength) return;
        reported = doneLength;
        onProgress(doneLength, totalLength);
      },
    });
    return bundle.commands;
  })();
  toolchain.catch(() => (toolchain = undefined));
  return toolchain;
}

scope.onmessage = async ({ data }) => {
  const { id } = data;
  try {
    const tools = await load((loaded, total) => scope.postMessage({ id, type: "progress", loaded, total }));
    if (data.type === "load") {
      scope.postMessage({ id, type: "done" });
      return;
    }
    const result = await compileWasm(tools, data.request);
    scope.postMessage({ id, type: "done", result }, result.ok ? [result.artifact.data.buffer as ArrayBuffer] : []);
  } catch (error) {
    scope.postMessage({ id, type: "error", message: error instanceof Error ? error.message : String(error) });
  }
};
