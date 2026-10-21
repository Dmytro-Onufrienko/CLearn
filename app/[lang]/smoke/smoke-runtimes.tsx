"use client";

import { useEffect, useState } from "react";

/** Puts the browser runtime factories on `window.clearnSmoke` for Playwright (e2e/runtimes.spec.ts). */
export function SmokeRuntimes() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void Promise.all([import("@/src/runtime/wasm/browser"), import("@/src/runtime/linux/browser")]).then(([wasm, linux]) => {
      Object.assign(window, { clearnSmoke: { createWasmRuntime: wasm.createWasmRuntime, createLinuxRuntime: linux.createLinuxRuntime } });
      setReady(true);
    });
  }, []);
  return <p data-smoke-ready={ready}>{ready ? "runtimes ready" : "loading runtimes"}</p>;
}
