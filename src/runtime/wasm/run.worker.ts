/**
 * Web Worker that runs one program at a time (see run.ts).
 *   → { id, type: "run", wasm, request, options }   ← { id, type: "done", result: RunResult<WasmMetrics> }
 *   ← { id, type: "error", message } when the runtime itself fails (never for faults of the program).
 * A program stuck past `limits.wallMs` cannot be interrupted from inside this thread: the caller terminates
 * the worker and reports `wall-limit` itself.
 */
import type { RunRequest } from "../types.ts";
import { runWasm, type RunOptions } from "./run.ts";

type Request = { id: number; type: "run"; wasm: Uint8Array; request: RunRequest; options?: RunOptions };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<Request>) => void) | null;
  postMessage(message: unknown): void;
};

scope.onmessage = async ({ data }) => {
  try {
    const result = await runWasm(data.wasm, data.request, data.options);
    scope.postMessage({ id: data.id, type: "done", result });
  } catch (error) {
    scope.postMessage({ id: data.id, type: "error", message: error instanceof Error ? error.message : String(error) });
  }
};
