/**
 * Browser Web Worker that owns the Linux VM machine (protocol: src/runtime/worker-runtime.ts, handler: serve.ts).
 * v86 and the image are fetched from /rt/ (versioned, cached forever); progress reports the saved state, the
 * largest file (about 11 MB). Root filesystem files are fetched by v86 only when the guest reads them.
 */
import { runtimeAssetUrl } from "../assets.ts";
import type { WorkerScope } from "../wasm/serve.ts";
import type { Machine } from "./vm.ts";
import { serveLinux } from "./serve.ts";

async function download(url: string, onProgress: (loaded: number, total: number) => void): Promise<ArrayBuffer> {
  const response = await fetch(url);
  if (!response.ok || !response.body) throw new Error(`${url}: HTTP ${response.status}`);
  const total = Number(response.headers.get("content-length")) || 0;
  const chunks: Uint8Array[] = [];
  let loaded = 0;
  for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
    chunks.push(chunk);
    loaded += chunk.length;
    onProgress(loaded, Math.max(total, loaded));
  }
  const all = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) all.set(chunk, (offset += chunk.length) - chunk.length);
  return all.buffer;
}

serveLinux(self as unknown as WorkerScope, async (onProgress) => {
  const v86 = runtimeAssetUrl("v86");
  const image = runtimeAssetUrl("linux").slice(0, -1);
  const [{ V86 }, module, state] = await Promise.all([
    import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${v86}libv86.mjs`) as Promise<Pick<Machine, "V86">>,
    fetch(`${v86}v86.wasm`).then(async (response) => {
      if (!response.ok) throw new Error(`v86.wasm: HTTP ${response.status}`);
      return WebAssembly.compile(await response.arrayBuffer()); // works whatever MIME type the server sends
    }),
    download(`${image}/state.bin.zst`, onProgress),
  ]);
  return { V86, module, state, image } satisfies Machine;
});
