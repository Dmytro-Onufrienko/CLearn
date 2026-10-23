// The runtimes as the UI will use them: bundled by Turbopack, in Web Workers, assets from /rt/. Results must equal
// the Node adapter's (the code path CI and the content verifier use), so tests in Node stand for the browser.
import { existsSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { RUNTIME_ASSETS } from "../src/runtime/assets.ts";
import type { CompileRequest, Limits, RunResult, Runtime } from "../src/runtime/types.ts";
import { LINUX_SYSCALLS_SAMPLE, WASM_SAMPLES } from "../src/runtime/samples.ts";
import { createNodeWasmRuntime } from "../src/runtime/wasm/node.ts";

declare global {
  interface Window {
    clearnSmoke: { createWasmRuntime(): Runtime; createLinuxRuntime(): Runtime; createEmulatorRuntime(): Runtime };
  }
}

const LIMITS: Limits = { work: 1e9, memoryBytes: 64 << 20, outputBytes: 1 << 20, wallMs: 60_000 };
type Job = { request: CompileRequest; runs: { stdin: string; limits: Limits }[] };
/** Result without wall time (noisy) and without what differs by design between environments. */
const stable = (r: RunResult) => ({ ...r, metrics: r.metrics && { ...r.metrics, wallMs: 0 } });

async function open(page: Page) {
  const response = await page.goto("/en/smoke");
  if (response?.status() !== 200) throw new Error("/en/smoke is missing: build with `pnpm e2e:build` and stop any other server on port 3100");
  await expect(page.locator("[data-smoke-ready=true]")).toBeVisible({ timeout: 60_000 });
}

/** Compiles and runs each job in the page with one runtime of `kind`; returns run results, or the compile log. */
function inBrowser(page: Page, kind: "wasm" | "linux" | "emulator", jobs: Job[]) {
  return page.evaluate(
    async ({ kind, jobs }) => {
      const runtime = kind === "wasm" ? window.clearnSmoke.createWasmRuntime() : kind === "linux" ? window.clearnSmoke.createLinuxRuntime() : window.clearnSmoke.createEmulatorRuntime();
      try {
        const out = [];
        for (const job of jobs) {
          const compiled = await runtime.compile(job.request);
          if (!compiled.ok) return compiled.log;
          for (const run of job.runs) out.push(await runtime.run(compiled.artifact, run));
        }
        return out;
      } finally {
        runtime.dispose();
      }
    },
    { kind, jobs },
  );
}

const c = (source: string, std = "c17"): CompileRequest => ({ files: [{ path: "main.c", content: source }], language: "c", std, optimization: "O1" });

test("wasm: the samples give the same results as the Node adapter", async ({ page }) => {
  await open(page);
  const jobs = WASM_SAMPLES.map((s) => ({ request: c(s.source), runs: [{ stdin: s.stdin, limits: LIMITS }] }));
  const browser = await inBrowser(page, "wasm", jobs);
  const node = createNodeWasmRuntime();
  try {
    const expected = [];
    for (const job of jobs) {
      const compiled = await node.compile(job.request);
      if (!compiled.ok) throw new Error(compiled.log);
      expected.push(await node.run(compiled.artifact, job.runs[0]!));
    }
    expect(typeof browser === "string" ? browser : browser.map(stable)).toEqual(expected.map(stable));
  } finally {
    node.dispose();
  }
});

test("wasm: an endless loop hits the wall-clock backstop and the next run still works", async ({ page }) => {
  await open(page);
  const started = Date.now();
  const results = await inBrowser(page, "wasm", [
    { request: c("int main(void) { for (;;) {} }"), runs: [{ stdin: "", limits: { ...LIMITS, work: 1e15, wallMs: 1500 } }] },
    { request: c(WASM_SAMPLES[0]!.source), runs: [{ stdin: "", limits: LIMITS }] },
  ]);
  expect(results).toMatchObject([{ fault: { type: "wall-limit" }, metrics: null }, { stdout: "hello\n", exitCode: 0 }]);
  expect(Date.now() - started).toBeLessThan(15_000); // stopped at 1.5 s, not at the 60 s of the second job's limit
});

test("linux: fork + pipe, TCP loopback and poll in the VM", async ({ page }) => {
  // The image comes from a published release (docs/linux-image.md); until it is published, this test is skipped.
  test.skip(!existsSync(`public/rt/linux/${RUNTIME_ASSETS.linux.version}`), "Linux image not published yet");
  await open(page);
  const results = await inBrowser(page, "linux", [{ request: c(LINUX_SYSCALLS_SAMPLE.source, "c11"), runs: [{ stdin: "", limits: { ...LIMITS, wallMs: 10_000 } }] }]);
  expect(results).toMatchObject([{ stdout: LINUX_SYSCALLS_SAMPLE.stdout, exitCode: 0, fault: null, metrics: { kind: "linux" } }]);
});

test("emulator: STM32 firmware with printf and a SysTick interrupt, in the browser", async ({ page }) => {
  await open(page);
  const source = `#include <stdio.h>
#include "stm32f0xx.h"
volatile uint32_t ticks;
void SysTick_Handler(void) { ticks++; }
int main(void) { SysTick_Config(8000); while (ticks < 3) __WFI(); printf("ticks %lu\\n", (unsigned long)ticks); return 0; }`;
  const results = await inBrowser(page, "emulator", [{ request: { ...c(source, "c11"), optimization: "Os" }, runs: [{ stdin: "", limits: { ...LIMITS, work: 10_000_000 } }] }]);
  expect(results).toMatchObject([{ stdout: "ticks 3\n", exitCode: 0, fault: null, metrics: { kind: "emulator" }, observations: { interrupts: { "-1": 3 } } }]);
});
