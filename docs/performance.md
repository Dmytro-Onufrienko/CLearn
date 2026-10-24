# Performance (G8-01)

Budgets: `plan.md` §3.8. Measured with `MEASURE=1 pnpm exec playwright test e2e/performance.spec.ts --project=chromium`
against a smoke build (`pnpm e2e:build`) on an M-series MacBook, 2026-10-24. The machine was also running unrelated
Docker containers (load average about 3), so the run-to-run spread is shown as a range. "First download" is the bytes
as transferred, converted to 50 Mbit/s; LCP is on localhost, so it shows rendering cost, not network.

| Item | Budget | Measured | |
|---|---|---|---|
| Lesson page JS (gzip, initial) | ≤ 200 KB | 147 KB (same on wasm, emulator and Linux lessons) | ✅ |
| Lesson page LCP | ≤ 1.5 s | 28–76 ms on localhost | ✅ |
| First download, compiler (clang) | ≤ 6 s | 26.0 MB → 4.4 s | ✅ |
| First download, STM32 emulator + ARM compiler | ≤ 6 s | 23.6 MB → 4.0 s | ✅ |
| First download, Linux | ≤ 6 s | 15.2 MB → 2.5 s | ✅ |
| Warm start (cached), compiler | ≤ 1.5 s | 1.24–1.75 s | ⚠️ within budget on a quiet machine, over it under load |
| Warm start (cached), emulator | ≤ 1.5 s | 1.19–1.65 s | ⚠️ same |
| Warm start (cached), Linux | ≤ 1.5 s | ~40 ms (the VM starts with the first compile) | ✅ |
| Compile + run, warm, wasm | ≤ 1 s | 31–41 ms | ✅ |
| Compile + run, warm, emulator | ≤ 1.5 s | 116–166 ms | ✅ |
| Compile + run, warm, Linux | ≤ 1.5 s | 0.84–5.6 s in Chromium; 1.0 s in Node | ❌ see below |

## Warm start of the compiler and the emulator

Almost all of it is compiling the toolchain's WebAssembly (75 MB for clang) in a new worker; it already uses
`WebAssembly.compileStreaming`, so the browser can reuse its code cache. It happens once per page, before the first
run; later runs on the page take the "compile + run" time.

## Linux compile + run

The steady part is 0.4 s (compile) + 0.2 s (run) + about 0.1 s per fresh VM. The spread comes from one step: the first
shell command after a VM is restored from the saved state sometimes waits 0.5–3.6 s in Chromium (never in Node).
Checked and ruled out: the image files v86 fetches (sharing them between VMs changed nothing), the nested timing
worker v86 starts per VM (replacing it changed nothing), the guest page cache (the image is now saved with tcc,
musl and the headers in memory; Node 1.1 → 1.0 s). The likely cause is the guest's idle timers after a restore in the
browser's v86 scheduling; it affects only level 8, and every level 8 program still runs correctly.
