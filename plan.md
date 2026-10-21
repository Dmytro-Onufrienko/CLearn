# Plan: CLearn

How the product in `spec.md` is built. Governed by `constitution.md`. Gate 0 results are in §2; decisions that change earlier artifacts are listed in §1.2 and need owner approval.

## 1. Decisions

### 1.1 Summary

| Area | Decision |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript, static generation for all lesson/task pages |
| Styling | Tailwind CSS 4, own small component set, dark theme default |
| Content | MDX in repo, `@content-collections/core` + zod schemas, validated at build |
| i18n | Own minimal module (Next.js 16 pattern): routes `app/[lang]/...` (`/uk`, `/en`), typed dictionaries (UK is the source shape), `next/root-params`, redirect in `proxy.ts`, cookie written only by the language switch on click; preference also in DB from Gate 4. `next-intl` rejected: pulls native `@swc/core` and `@parcel/watcher` for features we do not use |
| Auth | `better-auth` with GitHub OAuth, allowlist from env `ALLOWED_GITHUB_LOGINS` |
| DB | Neon Postgres (Free), Drizzle ORM + `@neondatabase/serverless`, migrations on deploy |
| Editor | `monaco-editor` (lazy), own completion/hover data + clang code completion, clang diagnostics → markers |
| C/C++ runtime (levels 1–5, 9) | `WasmRuntime`: `@yowasp/clang` (clang 22, wasm32-wasip1) in a Web Worker, WASI shim, binary instrumentation for metrics |
| Embedded runtime (levels 6–7) | `EmulatorRuntime`: emulated **STM32F072RB** (Nucleo-F072RB): Cortex-M0 core from `rp2040js` + own STM32 peripheral models per ST reference manual RM0091; `microbit-clang-wasm` (clang 21 with ARM backend) + ATfE v6m picolibc sysroot |
| POSIX runtime (level 8) | `LinuxRuntime`: `v86` x86 emulator, Alpine Linux image with `tcc`, restored from a saved state |
| AI chat | Vercel AI SDK (`ai`), fallback chain Gemini → Groq → Cloudflare Workers AI → OpenRouter `:free`, configured by env |
| Search | MiniSearch index per locale, generated at build, loaded on demand |
| Tests | Vitest (unit), Playwright (browser smoke in Chromium, Firefox, WebKit against a build with the test-only `/[lang]/smoke` page), content verifier (CI) |
| CI | GitHub Actions: typecheck, lint, unit, content verification, build, browser smoke tests (Playwright) |
| Hosting | Vercel Hobby, compiler/emulator/VM assets in `public/rt/<name>/<version>/`, `Cache-Control: immutable` |

### 1.2 Decisions taken after owner review (2026-10-20)

1. **The course teaches STM32.** Emulated chip: STM32F072RB (Cortex-M0, 128 KB flash, 16 KB RAM; has GPIO, USART, SPI, I2C, DMA, timers and a real bxCAN controller). STM32 registers, addresses and behavior follow ST's RM0091. The CPU core is reused from `rp2040js` (proven in production); the STM32 peripherals are our own models (§2.3). Differences from STM32F4/H7 (FPU, M4 instructions, clock tree) are stated in lessons where they matter.
2. **Level 8 uses a real Linux in the browser (`LinuxRuntime`, v86).** WASI cannot run `fork`, sockets, `poll` faithfully (§2.4). Constitution §5.1 amended accordingly.
3. **Curriculum stays as in the source prompt.** Market research confirmed it; no additions.
4. **Memory-error detection in the browser is partial.** AddressSanitizer has no WebAssembly runtime. In the browser: UBSan with source location + heap canaries checked on `free`/exit. CI runs every example and reference solution natively with ASan+UBSan, so lesson content is fully checked.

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
- counter += 1 at every function entry and every loop iteration; += len/16 for `memory.copy`/`memory.fill`/`memory.init`;
- lowest stack pointer value tracked on every write to `__stack_pointer` → peak stack;
- heap: `malloc/calloc/realloc/free` wrapped via `-Wl,--wrap` in a hidden harness → live bytes and peak;
- complexity class (`src/judge/complexity.ts`, G2-07): classes O(1), O(log n), O(√n), O(n), O(n log n), O(n²), O(n³), O(cⁿ). Polynomial classes are fitted as a·f(n) + b (superlinear ones plus c·n for input reading) with non-negative coefficients, exponential growth with a free base; the error is the RMS residual divided by the range of the values, so a large constant cost neither hides nor fakes growth; the simplest class within 1.5 × best + 0.2 % wins, unless a more expensive class fits more than 10× better (then "between classes": a simpler class must not claim better than the truth), and the effective exponent of n must match the class (both checks skipped for exact fits). Growth that fits no class well (table doubling, n√n, n log² n) is reported as "between classes" with the nearest two and the exponent, never as a confident wrong class. At least 5 sizes; spans ≥ 16× recommended. Memory = heap peak + shadow-stack peak + 8 bytes × peak call-depth units (recursion held in wasm locals is visible).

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
- When input parsing dominates, an extra log factor is diluted: reading one number with scanf costs about 17 work units, so a whole stdin program sorting its input still classifies as O(n log n) in tests, but heavier input handling could mask it. Mitigation: tasks that grade complexity are function tasks (only the call is measured); CI asserts that the reference solution is classified as declared and a known worse solution is not.
- n² log n is reported as O(n²) and n log log n as O(n log n); a constant cost that wobbles with n (digit counts) is reported as between classes. Logarithmic tasks use sizes that are powers of two.
- Average-case algorithms depend on the generator; generators are fixed-seed.
- In a function task, code that runs before `main` (a C++ static constructor, `__attribute__((constructor))`) is outside the measured region: it could read stdin ahead and make the call look O(1). Not prevented (single-user platform, the owner only fools themselves); the reference solution and the code review after AC show the honest approach.
- Generator sizes are judged too: output is compared with the reference output stored by the content pipeline (WA/RE there sets the verdict); a limit (TLE/MLE) at a large size does not, the program keeps AC and is measured on the sizes it finished (at least 5).
- Peak stack can be up to 128 bytes low: leaf functions with small frames use memory below the stack pointer without moving it (wasm32 "red zone"). Negligible for complexity classes; shown as part of the measurement error.

Limits: TLE = counter over budget (deterministic) + wall-clock backstop (worker terminate); MLE = heap cap in the malloc wrapper + `--max-memory`; stack 8 MB (`-z stack-size`, `--stack-first`), overflow → RE "stack overflow".

Recursion depth (measured in G2-06): browser engines run wasm calls on their own native stacks, and cold code (baseline compilers, largest frames) allows far less depth than warm code. Cold maximum depth of a DFS over an adjacency list at -O0, in a worker: Chromium 745, Firefox 2 485, WebKit (Safari) 242, Node 1 481; and it depends on the function's frame. The instrumenter therefore keeps a weighted stack budget: each call costs the callee's parameters + locals + 8 units, and runs stop with stack-overflow above 30 000 units (`STACK_LIMIT_UNITS`, about 45 % below cold Chromium, because values on the wasm operand stack are not in the cost). With it, maximum depth is the same in Node, Chromium and Firefox. Guidance for task authors (depth available at -O0): small recursive function ≈ 1 850; DFS over an adjacency list ≈ 350; C++ `std::function` DFS ≈ 240. Tasks keep recursion within these numbers and lessons explain why (real PCs allow ~100 000 levels, microcontrollers far fewer). Safari's stack is about a third of Chromium's, so it can still report stack-overflow sooner.

UB in the browser: `-fsanitize=undefined` with own handler implementations (exact wasm signatures) reports kind and `file:line:col`, e.g. `signed integer overflow at m.c:5:13`, `array index out of bounds at m.c:7:24`. ASan has no wasm runtime → not available (see §1.2.4).

### 2.3 Cortex-M emulator and ARM compilation

Emulator candidates:

| Candidate | Status | Verdict |
|---|---|---|
| QEMU in wasm (TCI, upstream since 10.1) | experimental; STM32 machines lack GPIO, DMA, I2C ([Veecle, 2026-08](https://veecle.ai/blog/qemu-for-cortex-m-what-works)) | rejected: unstable, no GPIO |
| Unicorn | CPU only, no NVIC/peripherals | rejected |
| Velxio / emul | STM32 runs server-side or build service | rejected: needs server |
| `rp2040js` 1.4.1 as-is | real RP2040 model, but the course must teach STM32 | rejected as a chip; **its Cortex-M0 core is reused** |
| `rp2040js` core + own STM32F072 peripherals | core is separable (needs only memory read/write); NVIC/SysTick reused | **chosen** |
| Own Cortex-M3/M4 core | months of work, correctness risk | rejected |

STM32 spike (`spikes/stm32`): bare-metal firmware written against STM32F0 registers (RCC clock enable, GPIOA MODER/AFR/BSRR, USART2 BRR/CR1/ISR/TDR, SysTick) compiled in the browser compiler, run on the `rp2040js` core with spike models → UART text, LED PA5 toggled by SysTick interrupt, cycle timeline recorded. The model already reports a typical real-chip mistake: writing USART2 while its RCC clock is off.

Peripheral models (Gate 6): RCC, GPIO, EXTI, USART, TIM (basic/general), SysTick/NVIC/SCB, SPI, I2C, DMA, bxCAN, ADC (as tasks need). Validation: registers and reset values from RM0091; ST's official CMSIS device header and LL drivers (STM32CubeF0, BSD-3) compiled and run against the models in CI; Renode's STM32F0 models as a cross-reference. Simplifications per peripheral listed in `docs/emulator.md`.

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
- Build (G2-10, `docs/linux-image.md`): `scripts/build-linux-image.ts` (Docker + v86 in Node) → `alpine3.21-648304a77b0b`: state 11.2 MB zstd, rootfs 38.6 MB zstd files, 50.1 MB total; restore 96 ms in Node. The archive is a release asset of the public repo `clearn-assets` (this repo is private; its assets would need a token in Vercel), pinned by sha256 in `src/runtime/assets.ts` and downloaded at build by `copy-runtime-assets.ts`.

Metrics for level 8: verdict, wall time (reference only), peak RSS from busybox `time` around the program. Complexity class is not computed for level 8 tasks (they test system behavior, not algorithms).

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
app/                       Next.js routes: [lang]/(learn)/..., global-not-found.tsx, api/auth, api/ai, api/progress
src/
  runtime/                 Runtime interface, verdicts, metrics, classifier
    wasm/                  WasmRuntime: worker, WASI shim, instrumenter, harness, UBSan handlers
    emulator/              EmulatorRuntime: worker, ELF loader, board support, run loop, peripheral probes
    linux/                 LinuxRuntime: worker, v86 control (fresh VM per compile/run), command protocol
    worker-runtime.ts      Runtime over workers (queue, time limits, backstop), shared by wasm and linux
  editor/                  Monaco setup, completion/hover providers, diagnostics mapping
  content/                 schemas (zod), content build (fails on any invalid file), MDX components
  db/                      Drizzle schema, migrations, queries
  ai/                      provider adapters, chain, breaker, context builder
  i18n/                    messages uk/en
content/                   format: src/content/schemas.ts; tree shape: src/content/layout.ts; built by
                           content-collections.ts + scripts/build-content.ts (any problem stops the build)
  levels/<NN-level>/       level.yaml (titles uk/en, runtime)
    <NN-module>/           module.yaml
      <NN-topic>/
        lesson.uk.mdx  lesson.en.mdx       frontmatter: title, summary, standard, prerequisites
        tasks/<NN-task>/   (order = difficulty order; the capstone comes last)
          task.yaml        kind, language, std (default + allowed), optimization, limits, comparator, difficulty,
                           tags, editable files, complexity (sizes + declared classes)
          statement.{uk,en}.md (title) hints.{uk,en}.md (three "## " sections) solution-note.{uk,en}.md
          starter/<files>  reference/<files>  wrong/<variant>/<file>  hidden/ (harness of function tasks, other
                           hidden task files)  provided/ (task files shown read-only)
          gen.ts (complexity)  checker.ts (custom comparator)  tests/{visible,hidden}/NAME.{in,out}
  errors/*.yaml            compiler message pattern → human explanation (uk/en)
  reference/*.yaml         libc/C++ completion and hover data per header (uk/en)
scripts/                   verify-content, build-content, build-search-index, copy-runtime-assets, build-linux-image (+ linux-image/)
public/rt/<name>/<version>/  runtime assets put there at build (git-ignored): pinned packages copied from node_modules; the Linux image downloaded from a clearn-assets release (sha256-pinned)
docs/  reviews/
```

- Content routes (`[lang]/levels/...`, tasks) list every slug in `generateStaticParams`. With `cacheComponents`, an unknown slug that calls `notFound()` streams a 200 shell and the 404 UI renders client-side; listing all slugs keeps real pages static and unknown ones on the server-rendered global 404.

### 3.2 Runtime interface

Source of truth: `src/runtime/types.ts` (contract, fault-to-verdict table, lifecycle, limits per runtime). Summary:
- `Runtime<M>`: `load`, `compile(CompileRequest) → CompileResult`, `run(Artifact, RunRequest) → RunResult<M>`, `dispose`. Calls are queued; user-program failures are results, never rejections.
- `CompileRequest.files` is the whole program (user files + task files such as a function task's `harness.c`); the runtime adds only its fixed support files for paths not already present.
- `RunResult`: stdout, stderr, exit code, `Fault` (stable UB keys, crash, limits), metrics union — wasm `{work, heapPeak, stackPeak, wallMs}` (region-scoped for function tasks), emulator `{cycles, flash, ram, stackPeak}`, linux `{maxRss, wallMs}`.
- Embedded checks (UART bytes, GPIO timeline, register values, interrupt counts) are added in G6-13 as an emulator-only `observations` field that the emulator always returns; the judge evaluates them. A firmware that is meant to run forever stops at its cycle budget, which the judge treats as normal end for embedded tasks.
- A `Judge` (shared) runs tests, compares output (`src/judge/compare.ts`: lines — the default, exact, tokens, float, custom checker), computes the verdict and, for wasm tasks, the complexity classes. UI depends only on `Runtime` + `Judge`.

Each runtime lives in its own Web Worker. The main thread never runs user code. Workers are terminated on wall-clock backstop or page leave.

### 3.3 Embedded specifics (levels 6–7)

- Target: Nucleo-F072RB layout (LED PA5, USART2 on PA2/PA3 as the console, user button PC13).
- User code is linked with a hidden board support file (vector table, startup, `.data`/`.bss` init, USART2-backed `stdout`, `_exit` → `bkpt`). Lessons that teach startup code and linker scripts expose these files as editable.
- Headers: ST's CMSIS device header `stm32f072xb.h` and LL drivers are available to user code, as in STM32CubeIDE.
- Task checks: UART output, GPIO pin timeline, register values at exit, interrupt counts, cycle budgets.
- Level 7 CAN uses the emulated bxCAN with a virtual bus (loopback and a simulated second node).

### 3.4 Content pipeline and CI verification

- MDX code blocks (`src/content/mdx/remark-lesson.ts`): `` ```c run std=c11 `` is a complete program, followed by an optional `` ```stdin `` block and a required `` ```output `` block (expected output); `` ```c fragment `` is shown, not run; C/C++ blocks must say one of the two. `runtime=emulator|linux` overrides the level's runtime. Lessons may use `<Standard min="c99" />` and `<RealHardware>` (required in emulator levels, FR-LES-4); the page adds "If something is unclear" from the prerequisites.
- `scripts/verify-content.ts` (CI and locally):
  1. schema validation, UK/EN pairing (both files; same code blocks, standard and prerequisites), prerequisite graph (each prerequisite is an earlier topic) — done by the content build itself (`scripts/build-content.ts`, G3-01/G3-02); links between lessons are checked once lesson URLs exist (G3-04);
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
| Safari's small engine stack (recursion ~250–300 deep at -O0) | weighted stack budget identical in Chromium, Firefox and CI; tasks stay well inside it; Chromium-based browsers and Firefox recommended |
| Vercel rejects or does not compress large assets | pre-gzip + `DecompressionStream`, chunking (§2.7) |
| Complexity misclassification on a task | CI check on reference and worse solutions; per-task sizes |
| Content correctness (owner cannot verify C) | CI verification §3.4, self-review with sources, `[verify]` marks |
| Own STM32 peripheral models differ from silicon | RM0091 as spec, ST LL drivers run against models in CI, Renode cross-check, per-peripheral notes in `docs/emulator.md` |
| GitHub Actions minutes exhausted | content-hash caching; verification can run locally |

## 5. Open Questions

None for the owner. Technical questions are decided in this plan.
