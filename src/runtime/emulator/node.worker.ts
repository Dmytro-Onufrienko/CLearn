/** Node worker thread entry for the emulator runtime: the toolchain from node_modules, the vendor bundle from public/rt/. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parentPort, workerData } from "node:worker_threads";
import { RUNTIME_ASSETS } from "../assets.ts";
import type { Toolchain } from "../wasm/compile.ts";
import type { WorkerScope } from "../wasm/serve.ts";
import { serveArmCompiler, serveEmulator, unpackSysroot } from "./serve.ts";

const port = parentPort!;
const scope: WorkerScope = { onmessage: null, postMessage: (message, transfer) => port.postMessage(message, transfer as never) };
port.on("message", (data) => scope.onmessage?.({ data: data as never }));

const root = join(import.meta.dirname, "..", "..", "..");
if (workerData === "compile") {
  serveArmCompiler(scope, async () => {
    const { commands } = (await import("microbit-clang-wasm")) as unknown as { commands: Toolchain };
    await commands.clang(["--version"], {}, { stdout: null, fetchProgress: () => {} });
    const bundle = readFileSync(join(root, "public", "rt", "arm-sysroot", RUNTIME_ASSETS["arm-sysroot"].version, "bundle.json"), "utf8");
    return { toolchain: commands, sysroot: unpackSysroot(JSON.parse(bundle)) };
  });
} else serveEmulator(scope);
