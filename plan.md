# Plan: CLearn

How the product in `spec.md` is built. Governed by `constitution.md`. Gate 0 results are in §2; decisions that change earlier artifacts are listed in §1.2 and need owner approval.

## 1. Decisions

### 1.1 Summary

| Area | Decision |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript, static generation for all lesson/task pages |
| Styling | Tailwind CSS 4, own small component set, dark theme default |
| Content | MDX in repo, `@content-collections/core` + zod schemas, validated at build |
| i18n | `next-intl`, routes `/uk/...` and `/en/...`, preference in cookie + DB |
| Auth | `better-auth` with GitHub OAuth, allowlist from env `ALLOWED_GITHUB_LOGINS` |
| DB | Neon Postgres (Free), Drizzle ORM + `@neondatabase/serverless`, migrations on deploy |
| Editor | `monaco-editor` (lazy), own completion/hover data + clang code completion, clang diagnostics → markers |
| C/C++ runtime (levels 1–5, 9) | `WasmRuntime`: `@yowasp/clang` (clang 22, wasm32-wasip1) in a Web Worker, WASI shim, binary instrumentation for metrics |
| Embedded runtime (levels 6–7) | `EmulatorRuntime`: `rp2040js` (Cortex-M0+, RP2040 peripherals) + `microbit-clang-wasm` (clang 21 with ARM backend) + ATfE v6m picolibc sysroot |
| POSIX runtime (level 8) | `LinuxRuntime`: `v86` x86 emulator, Alpine Linux image with `tcc`, restored from a saved state |
| AI chat | Vercel AI SDK (`ai`), fallback chain Gemini → Groq → Cloudflare Workers AI → OpenRouter `:free`, configured by env |
| Search | MiniSearch index per locale, generated at build, loaded on demand |
| Tests | Vitest (unit), Playwright (browser smoke), content verifier (CI) |
| CI | GitHub Actions: typecheck, lint, unit, content verification, build |
| Hosting | Vercel Hobby, compiler/emulator/VM assets in `public/rt/<version>/`, `Cache-Control: immutable` |

### 1.2 Changes to approved artifacts (need owner approval)

1. **Emulated chip is RP2040 (Cortex-M0+), not STM32 (Cortex-M3/M4).** No stable browser-side STM32 emulator exists (§2.3). `rp2040js` is a real-chip model used in production by Wokwi, with full peripheral set. STM32 is covered by "On STM32" mapping blocks in every register-level lesson.
2. **Third runtime `LinuxRuntime` for level 8.** WASI cannot run `fork`, sockets, `poll` faithfully. A real Linux kernel in v86 can (§2.4). Requires amending constitution §5.1 ("two implementations" → three).
3. **Curriculum additions** from market research (`docs/market-research.md`): Embedded Linux build/boot module (L8), RTOS landscape topic (L7), "On STM32" blocks (L6), reading C++ firmware (L9).
4. **AddressSanitizer is not available in the browser.** UB is detected by UBSan with source location; heap overflows are detected only on writes past allocation (canary check on `free`/exit). CI still runs every example and reference solution natively with ASan+UBSan.

## 2. Gate 0 results

Spike code: `spikes/` (not part of the product; kept locally for reference).
Machine: Apple M-series, Node 24, headless Chromium 156 via Playwright.

### 2.1 WASM compiler for C and C++

Candidates: `@yowasp/clang` (clang 22.1, wasm32-wasip1, active), TCC (C only, no C23/C++), Emscripten-in-browser (`emception`, much larger, stale).

Results with `@yowasp/clang` 22.0.0-git20542-10:
- `-std=c89|c99|c11|c17|c23` all work (c89 correctly lacks `__STDC_VERSION__`); `clang++ -std=c++20` with `<array>`, `<span>`, `<string_view>` works.
- Size: `llvm.core.wasm` 75 MB raw / 16 MB brotli; sysroot tar 29 MB raw / 2 MB brotli.
- Browser (Chromium, local server): first compile 531 ms (includes wasm compile), next compile 46 ms; run of qsort on 20,000 ints 11 ms.
- Node: C compile ~45 ms, C++ with std headers ~1.2 s.

Decision: `@yowasp/clang`, pinned exact version, assets self-hosted.

### 2.2 Memory and complexity measurement

Wall time in the browser is noisy (spike: 0.9 ms vs 0.1 ms for the same run due to JIT). Chosen method: **deterministic work counter via wasm binary instrumentation** (own rewriter, ~150 lines, `spikes/clang/instrument.mjs`):
- counter += 1 at every function entry and every loop iteration; += len/16 for `memory.copy`/`memory.fill`;
- lowest stack pointer value tracked on every write to `__stack_pointer` → peak stack;
- heap: `malloc/calloc/realloc/free` wrapped via `-Wl,--wrap` in a hidden harness → live bytes and peak;
- complexity class: least-squares fit of counter vs n for O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ), smallest normalized residual wins; same for memory.

Spike results (sizes 500…8000, doubling):

| Program | Time class | Memory class | Repeat identical |
|---|---|---|---|
| sum of input | O(n) | O(1) | yes |
| store + sum | O(n) | O(n) | yes |
| `qsort` | O(n log n) | O(n) | yes |
| bubble sort | O(n²) | O(n) | yes |
| recursion depth n | O(n) | O(n) (stack 128 KB) | yes |
| `memcpy` n×64 | O(n) | O(n) | yes |

Known error of the method (shown in UI, FR-MET-4):
- Counts work units, not instructions; constant factors are not comparable across programs, only growth.
- When input parsing dominates, an extra log factor can be masked. Mitigation: function-kind tasks measure only the call (harness reads the counter before/after); stdin tasks choose sizes where the algorithm dominates; CI asserts that the reference solution is classified as declared and a known worse solution is not.
- Average-case algorithms depend on the generator; generators are fixed-seed.

Limits: TLE = counter over budget (deterministic) + wall-clock backstop (worker terminate); MLE = heap cap in the malloc wrapper + `--max-memory`; stack 8 MB (`-z stack-size`), overflow → RE "stack overflow".

UB in the browser: `-fsanitize=undefined` with own handler implementations (exact wasm signatures) reports kind and `file:line:col`, e.g. `signed integer overflow at m.c:5:13`, `array index out of bounds at m.c:7:24`. ASan has no wasm runtime → not available (see §1.2.4).

### 2.3 Cortex-M emulator and ARM compilation

Emulator candidates:

| Candidate | Status | Verdict |
|---|---|---|
| QEMU in wasm (TCI, upstream since 10.1) | experimental; STM32 machines lack GPIO, DMA, I2C ([Veecle, 2026-08](https://veecle.ai/blog/qemu-for-cortex-m-what-works)) | rejected: unstable, no GPIO |
| Unicorn | CPU only, no NVIC/peripherals | rejected |
| Velxio / emul | STM32 runs server-side or build service | rejected: needs server |
| `rp2040js` 1.4.1 | TypeScript, Cortex-M0+ core, NVIC, SysTick, UART, SPI, I2C, PWM, timers, DMA, PIO, ADC, GPIO; used by Wokwi | **chosen** |
| Own Cortex-M3/M4 emulator | months of work, correctness risk | rejected |

ARM compiler candidates: `@yowasp/clang` has only the WebAssembly backend. `microbit-clang-wasm` 21.11.0-alpha.3 (clang 21.1.1 + LLD with the ARM backend, Apache-2.0, derived from YoWASP) works. Its bundled libraries are for Cortex-M4 only, so we add the `armv6m_soft_nofp_size` picolibc multilib from Arm Toolchain for Embedded 21.1.1 (4 MB libs + headers; 2.9 MB gzip).

Full chain proven in Chromium: C (user `main` + hidden board support file) → ELF via clang+LLD in a worker → own ELF loader → `rp2040js` → output through emulated UART0, SysTick interrupt with `wfi`, `printf`/`malloc` from picolibc, division from compiler-rt.
- Compile+link in browser: 836 ms; run: 2 ms; image 9 KB.
- Metrics: flash/RAM from section sizes, cycles from the core (deterministic), peak stack by stack painting (spike: 292 B).
- Found: `rp2040js` does not wake the core from `wfi` on SysTick in its `Simulator` loop; our run loop checks pending interrupts after advancing the clock (fixed in the spike).
- Things not modeled exactly are listed per peripheral in `docs/emulator.md` (created at Gate 6).

Risk: `microbit-clang-wasm` is alpha with one maintainer. Mitigation: exact version pin, tarball mirrored as a release asset of this repo, fallback recipe = build LLVM for WASI with `LLVM_TARGETS_TO_BUILD="WebAssembly;ARM"` using YoWASP's `build.sh`.

### 2.4 POSIX runtime for level 8

Proven in Node and to be re-proven in the browser at Gate 2b: `v86` 0.5.472 (BSD-2), Alpine 3.21 i386, kernel 6.12, `tcc` built from source, rootfs over 9p.
- `fork` + pipe, TCP loopback client/server, `poll`: work.
- `tcc` compile 0.54 s inside the VM; program run 0.02 s.
- Cold boot 27 s → unusable; **saved state** 36 MB raw / 12 MB brotli, restore 30 ms, first compile+run 382 ms.
- Assets: state 12 MB + rootfs files fetched lazily (43 MB total, only touched files are loaded).

Metrics for level 8: verdict, wall time (reference only), peak RSS via `getrusage` in a wrapper. Complexity class is not computed for level 8 tasks (they test system behavior, not algorithms).

### 2.5 Database

| Option | Card | Inactivity | Verdict |
|---|---|---|---|
| Neon Free | no | compute scales to zero, data kept; "none of these limits delete your data" | **chosen** |
| Supabase Free | no | project paused after 7 days, manual restore within 90 days | rejected |
| Vercel Postgres | now Neon via Marketplace | — | same as Neon, direct account is simpler |

### 2.6 AI providers

See `docs/costs.md`. Default chain: Gemini Flash-Lite (largest free daily quota on Gemini) → Groq → Cloudflare Workers AI → OpenRouter `:free`. Exact model names live in env and are verified at Gate 5 against the consoles, since official pages do not publish free limits for Gemini and Groq.

### 2.7 Hosting of large assets

Per runtime (brotli): WASM compiler ~18 MB, ARM compiler ~16 MB + sysroot 3 MB, Linux VM ~12 MB state + lazy files. Each is loaded only on pages that need it and cached by the browser forever (versioned URL).

Vercel's 100 MB "static file uploads" limit applies to CLI uploads; we deploy from Git. First Gate 1 task deploys the real assets to confirm. Fallbacks if Vercel rejects or does not compress them: store pre-gzipped files and decompress with `DecompressionStream`; split files into ≤ 20 MB chunks.

## 3. Architecture

### 3.1 Repository layout

```
app/                       Next.js routes: [locale]/(learn)/..., api/auth, api/ai, api/progress
src/
  runtime/                 Runtime interface, verdicts, metrics, classifier
    wasm/                  WasmRuntime: worker, WASI shim, instrumenter, harness, UBSan handlers
    emulator/              EmulatorRuntime: worker, ELF loader, board support, run loop, peripheral probes
    linux/                 LinuxRuntime: worker, v86 control, command protocol
  editor/                  Monaco setup, completion/hover providers, diagnostics mapping
  content/                 schemas (zod), loaders, MDX components
  db/                      Drizzle schema, migrations, queries
  ai/                      provider adapters, chain, breaker, context builder
  i18n/                    messages uk/en
content/
  levels/<NN-level>/<NN-module>/<NN-topic>/
    lesson.uk.mdx  lesson.en.mdx
    tasks/<task-id>/
      task.yaml            meta: kind, runtime, std, limits, sizes, declared complexity, tags
      statement.uk.md statement.en.md  hints.uk.md hints.en.md  solution-note.uk.md solution-note.en.md
      starter.c  reference.c  wrong/*.c  harness.c (function tasks)  gen.ts  tests/*.in *.out
  errors/                  compiler error → human explanation mapping (uk/en)
  reference/               libc/C++ completion and hover data (uk/en)
scripts/                   verify-content, build-search-index, copy-runtime-assets, build-linux-image
public/rt/<version>/       runtime assets (copied at build; Linux image built by script and committed)
docs/  reviews/
```

### 3.2 Runtime interface

```ts
type Verdict = 'AC' | 'WA' | 'CE' | 'RE' | 'MLE' | 'TLE';
interface Runtime {
  readonly kind: 'wasm' | 'emulator' | 'linux';
  load(onProgress?: (done: number, total: number) => void): Promise<void>;
  compile(req: CompileRequest): Promise<CompileResult>;   // diagnostics[], artifact | null, sizes
  run(artifact: Artifact, req: RunRequest): Promise<RunResult>; // stdout, stderr, exit, fault, metrics
  dispose(): void;                                          // terminates the worker
}
```
- `CompileRequest`: files, language (c/cpp), `std`, `opt`, extra flags allowed per task.
- `RunRequest`: stdin, limits (work/cycles budget, heap, output bytes, wall backstop), probes (embedded: GPIO/UART expectations).
- `RunResult.metrics`: discriminated union — wasm `{work, heapPeak, stackPeak, wallMs}`, emulator `{cycles, flash, ram, stackPeak}`, linux `{wallMs, maxRss}`.
- A `Judge` (shared) runs tests, compares output (exact / token / custom checker), computes the verdict and, for wasm tasks, the complexity classes. UI depends only on `Runtime` + `Judge`.

Each runtime lives in its own Web Worker. The main thread never runs user code. Workers are terminated on wall-clock backstop or page leave.

### 3.3 Embedded specifics (levels 6–7)

- User code is linked with a hidden board support file (vector table, startup, `.data`/`.bss` init, UART-backed `stdout`, `_exit` → `bkpt`). Lessons that teach startup code and linker scripts expose these files as editable.
- Task checks: UART output, GPIO pin timeline, register values at exit, interrupt counts, cycle budgets.
- "On STM32" block: same task's register-level code for STM32F4 shown side by side, compiled in CI with ATfE for `cortex-m4` (compile-only check, not executed).
- Level 7 CAN: frame pack/unpack and bit timing are pure software (RP2040 has no CAN controller); stated in the lesson.

### 3.4 Content pipeline and CI verification

- MDX code blocks carry metadata: `` ```c run std=c11 expect="..." `` or reference an `.out` file. Embedded and Linux blocks carry `runtime=emulator|linux`.
- `scripts/verify-content.ts` (CI and locally):
  1. schema validation, UK/EN pairing, link/prerequisite graph (no forward references);
  2. every C block: native `gcc` and `clang` with `-Wall -Wextra -Wpedantic -fsanitize=address,undefined`, output compared; then the same through `WasmRuntime` in Node, output compared;
  3. embedded blocks: `EmulatorRuntime` in Node; STM32 blocks: ATfE compile-only;
  4. Linux blocks: `LinuxRuntime` in Node from the saved state;
  5. tasks: reference passes all tests (native with sanitizers + target runtime), every `wrong/*.c` fails at least one test, measured classes of the reference = declared.
- Results cached by content hash to stay within 2,000 Actions minutes/month.

### 3.5 Editor

- Monaco loaded via dynamic import only on pages with an editor.
- Completion: static data (`content/reference`, keywords, snippets, bilingual docs) + clang semantic completion (`-fsyntax-only -Xclang -code-completion-at`) run in the compiler worker, debounced.
- Diagnostics: clang stderr parsed into `{file,line,col,severity,message,flag}` → Monaco markers; human explanation looked up in `content/errors`, fallback button "Ask AI".
- Standard selector from the task's allowed list; level 5 shows ARM Thumb assembly (`-S`, ARM compiler) for `-O0..-O3`, `-Os`.

### 3.6 Auth, data, progress

- better-auth, GitHub provider; sign-in rejected unless the GitHub login is in `ALLOWED_GITHUB_LOGINS`.
- `proxy.ts` checks the signed session cookie without a DB round-trip, so lessons stay readable when the DB is down (NFR-4). Exact mechanism (cookie cache vs stateless session) confirmed at Gate 4.
- Tables: better-auth's `user`, `session`, `account`; `progress_topic`, `progress_task` (solved, hints revealed, draft code, updated_at), `submission` (task, code, std, verdict, metrics jsonb, created_at), `ai_usage` (date, count), `user_pref` (locale, last_path).
- Drafts autosave debounced 5 s. JSON export endpoint for all user data (FR-PRG-4).
- Migrations: `drizzle-kit migrate` in the Vercel build step; startup env check lists missing variables on a dedicated error page.

### 3.7 AI chat

- Route handler `app/api/ai/route.ts`, auth-checked, streams via AI SDK.
- Adapters: `@ai-sdk/google`, `@ai-sdk/groq`, `@ai-sdk/openai-compatible` (Cloudflare, OpenRouter). Chain from env `AI_CHAIN` (`provider:model` list).
- Fallback before the first token on 429/5xx/timeout (per-call timeout 15 s); circuit breaker per instance (3 failures → skip 10 min); daily cap from `ai_usage`.
- Context builder: project blurb + lesson/task excerpt + user code + last verdict, truncated to the smallest context in the chain.

### 3.8 Performance budgets

| Item | Budget |
|---|---|
| Lesson page JS (gzip, without lazy chunks) | ≤ 200 KB |
| Lesson page LCP, desktop broadband | ≤ 1.5 s |
| Runtime first-ever download at 50 Mbit/s | ≤ 6 s per runtime |
| Runtime warm start (cached) | ≤ 1.5 s |
| Compile + run typical task, warm | ≤ 1 s (wasm), ≤ 1.5 s (emulator), ≤ 1.5 s (linux) |

## 4. Risks

| Risk | Mitigation |
|---|---|
| `microbit-clang-wasm` alpha disappears or breaks | pin, mirror tarball, YoWASP build recipe as fallback |
| Free AI quotas shrink | chain of 4 providers, own daily cap, chat is non-critical |
| Vercel rejects or does not compress large assets | pre-gzip + `DecompressionStream`, chunking (§2.7) |
| Complexity misclassification on a task | CI check on reference and worse solutions; per-task sizes |
| Content correctness (owner cannot verify C) | CI verification §3.4, self-review with sources, `[verify]` marks |
| `rp2040js` behavior differs from silicon | per-peripheral notes in `docs/emulator.md`; lessons state differences |
| GitHub Actions minutes exhausted | content-hash caching; verification can run locally |

## 5. Open Questions

1. Approve §1.2.1: RP2040 (Cortex-M0+) as the emulated chip with "On STM32" mapping blocks?
2. Approve §1.2.2: third runtime `LinuxRuntime` (v86) for level 8, with constitution §5.1 amended?
3. Approve §1.2.3: curriculum additions from market research?
4. Accept §1.2.4: no ASan in the browser (UBSan + heap canaries instead; full sanitizers in CI)?
