"use client";

import type { Runtime } from "./types";
import type { WorkerRuntime } from "./worker-runtime";

type Kind = "wasm" | "linux" | "emulator";
// One runtime of each kind per page, created on first use (the compiler is downloaded only then).
const runtimes = new Map<Kind, Promise<WorkerRuntime<never>>>();

export function pageRuntime(kind: Kind): Promise<Runtime & Pick<WorkerRuntime<never>, "complete" | "assembly">> {
  let runtime = runtimes.get(kind);
  if (!runtime) {
    const create = { wasm: () => import("./wasm/browser").then((m) => m.createWasmRuntime()), linux: () => import("./linux/browser").then((m) => m.createLinuxRuntime()), emulator: () => import("./emulator/browser").then((m) => m.createEmulatorRuntime()) };
    runtime = create[kind]() as Promise<WorkerRuntime<never>>;
    runtime.catch(() => runtimes.delete(kind)); // a failed download is tried again next time
    runtimes.set(kind, runtime);
  }
  return runtime as unknown as Promise<Runtime & Pick<WorkerRuntime<never>, "complete" | "assembly">>;
}
