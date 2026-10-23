/** Browser worker owning the ARM toolchain and the vendor bundle, fetched from /rt/ on first use (serve.ts). */
import { runtimeAssetUrl } from "../assets.ts";
import type { Toolchain } from "../wasm/compile.ts";
import type { WorkerScope } from "../wasm/serve.ts";
import { serveArmCompiler, unpackSysroot } from "./serve.ts";

serveArmCompiler(self as unknown as WorkerScope, async (onProgress) => {
  const [bundle, sysroot] = await Promise.all([
    import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${runtimeAssetUrl("armcc")}bundle.js`) as Promise<{ commands: Toolchain }>,
    fetch(`${runtimeAssetUrl("arm-sysroot")}bundle.json`).then((r) => {
      if (!r.ok) throw new Error(`arm-sysroot: HTTP ${r.status}`);
      return r.json();
    }),
  ]);
  // The toolchain downloads its wasm on the first command: run a trivial one now to report progress.
  await bundle.commands.clang(["--version"], {}, { stdout: null, fetchProgress: ({ doneLength, totalLength }) => onProgress(doneLength, totalLength) });
  return { toolchain: bundle.commands, sysroot: unpackSysroot(sysroot) };
});
