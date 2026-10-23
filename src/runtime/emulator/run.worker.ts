/** Browser worker that runs firmware on the emulated STM32 (serve.ts). */
import type { WorkerScope } from "../wasm/serve.ts";
import { serveEmulator } from "./serve.ts";

serveEmulator(self as unknown as WorkerScope);
