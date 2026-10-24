// Performance budgets of plan.md §3.8 (G8-01). Not part of the normal e2e run: `MEASURE=1 pnpm exec playwright test
// e2e/performance.spec.ts --project=chromium` against a smoke build. It prints the numbers and fails on a missed budget;
// the results are recorded in docs/performance.md.
import { gzipSync } from "node:zlib";
import { expect, test, type Page } from "@playwright/test";
import type { CompileRequest, Runtime } from "../src/runtime/types.ts";

declare global {
  interface Window {
    clearnSmoke: { createWasmRuntime(): Runtime; createLinuxRuntime(): Runtime; createEmulatorRuntime(): Runtime };
  }
}

test.skip(!process.env.MEASURE, "set MEASURE=1 to measure");

const MBIT = 50e6 / 8; // 50 Mbit/s in bytes per second
const row = (name: string, value: string, budget: string) => console.log(`${name.padEnd(46)} ${value.padStart(12)}   budget ${budget}`);

test("lesson pages: initial JS and LCP", async ({ browser }) => {
  for (const path of ["/en/learn/basics/start/build", "/en/learn/embedded/mcu/registers", "/en/learn/linux/posix/syscalls"]) {
    const context = await browser.newContext({ storageState: "e2e/.auth.json" });
    const page = await context.newPage();
    const scripts: Promise<number>[] = [];
    page.on("response", (r) => {
      if (r.request().resourceType() === "script") scripts.push(r.body().then((b) => gzipSync(b).length, () => 0));
    });
    await page.goto(path, { waitUntil: "networkidle" });
    const lcp = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          new PerformanceObserver((list) => resolve(list.getEntries().at(-1)!.startTime)).observe({ type: "largest-contentful-paint", buffered: true });
        }),
    );
    const js = (await Promise.all(scripts)).reduce((a, b) => a + b, 0);
    row(`${path}: JS gzip`, `${(js / 1024).toFixed(0)} KB`, "≤ 200 KB");
    row(`${path}: LCP (localhost)`, `${lcp.toFixed(0)} ms`, "≤ 1500 ms");
    expect(js).toBeLessThanOrEqual(200 * 1024);
    expect(lcp).toBeLessThanOrEqual(1500);
    await context.close();
  }
});

const SAMPLE: CompileRequest = { files: [{ path: "main.c", content: '#include <stdio.h>\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 100; i++) sum += i;\n    printf("%d\\n", sum);\n    return 0;\n}\n' }], language: "c", std: "c11", optimization: "O1" };
const BUDGET_RUN = { wasm: 1000, emulator: 1500, linux: 1500 };

/** Times one runtime in the page: load (cold or warm), then compile + run twice (the second is "warm"). */
function timeRuntime(page: Page, kind: "wasm" | "linux" | "emulator") {
  return page.evaluate(
    async ({ kind, request }) => {
      const s = window.clearnSmoke;
      const rt = kind === "wasm" ? s.createWasmRuntime() : kind === "linux" ? s.createLinuxRuntime() : s.createEmulatorRuntime();
      try {
        let t = performance.now();
        await rt.load();
        const load = performance.now() - t;
        const limits = { work: 1e9, memoryBytes: 64 << 20, outputBytes: 1 << 20, wallMs: 60_000 };
        const once = async () => {
          const t0 = performance.now();
          const compiled = await rt.compile(request);
          if (!compiled.ok) throw new Error(compiled.log);
          const t1 = performance.now();
          const result = await rt.run(compiled.artifact, { stdin: "", limits });
          return { compile: t1 - t0, execute: performance.now() - t1, result };
        };
        await once();
        t = performance.now();
        const { compile, execute, result } = await once();
        return { load, run: performance.now() - t, compile, execute, stdout: result.stdout };
      } finally {
        rt.dispose();
      }
    },
    { kind, request: SAMPLE },
  );
}

for (const kind of ["wasm", "emulator", "linux"] as const) {
  test(`runtime ${kind}: first download, warm start, compile + run`, async ({ browser }) => {
    const context = await browser.newContext({ storageState: "e2e/.auth.json" });
    const page = await context.newPage();
    await page.goto("/en/smoke");
    await expect(page.locator("[data-smoke-ready=true]")).toBeVisible({ timeout: 60_000 });
    // Bytes as transferred (compressed), for the first, cold use only.
    const sizes: Promise<number>[] = [];
    let counting = true;
    let requests = 0;
    page.on("requestfinished", (r) => {
      if (!new URL(r.url()).pathname.startsWith("/rt/")) return;
      if (counting) sizes.push(r.sizes().then((s) => s.responseBodySize));
      else requests++;
    });
    const cold = await timeRuntime(page, kind);
    await page.waitForLoadState("networkidle");
    const bytes = (await Promise.all(sizes)).reduce((a, b) => a + b, 0);
    counting = false;
    const warm = await timeRuntime(page, kind); // the same page: assets come from the HTTP cache
    row(`${kind}: compile / run, warm (asset requests ${requests})`, `${warm.compile.toFixed(0)} / ${warm.execute.toFixed(0)} ms`, "—");
    const download = bytes / MBIT;
    row(`${kind}: first download (${(bytes / 1048576).toFixed(1)} MB at 50 Mbit/s)`, `${download.toFixed(1)} s`, "≤ 6 s");
    row(`${kind}: cold load on localhost`, `${cold.load.toFixed(0)} ms`, "—");
    row(`${kind}: warm start`, `${warm.load.toFixed(0)} ms`, "≤ 1500 ms");
    row(`${kind}: compile + run, warm`, `${warm.run.toFixed(0)} ms`, `≤ ${BUDGET_RUN[kind]} ms`);
    expect(warm.stdout).toBe("5050\n");
    expect(download).toBeLessThanOrEqual(6);
    expect(warm.load).toBeLessThanOrEqual(1500);
    expect(warm.run).toBeLessThanOrEqual(BUDGET_RUN[kind]);
    await context.close();
  });
}
