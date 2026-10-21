/**
 * Node worker thread entry for the Linux runtime: v86 from node_modules, the image from public/rt/linux/<version>/
 * (put there by scripts/copy-runtime-assets.ts). Run by plain Node (type stripping), not by a bundler.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { parentPort } from "node:worker_threads";
import { RUNTIME_ASSETS } from "../assets.ts";
import type { WorkerScope } from "../wasm/serve.ts";
import { serveLinux } from "./serve.ts";

const port = parentPort!;
const scope: WorkerScope = { onmessage: null, postMessage: (message, transfer) => port.postMessage(message, transfer as never) };
port.on("message", (data) => scope.onmessage?.({ data: data as never }));

const root = join(import.meta.dirname, "..", "..", "..");
serveLinux(scope, async () => {
  const build = dirname(createRequire(join(root, "package.json")).resolve("v86"));
  const { V86 } = await import(join(build, "libv86.mjs"));
  const image = join(root, "public", "rt", "linux", RUNTIME_ASSETS.linux.version);
  const state = readFileSync(join(image, "state.bin.zst"));
  return {
    V86,
    module: await WebAssembly.compile(readFileSync(join(build, "v86.wasm"))),
    state: state.buffer.slice(state.byteOffset, state.byteOffset + state.length),
    image,
  };
});
