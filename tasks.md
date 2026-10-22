# Tasks: CLearn

Ordered work items. Governed by `constitution.md`, implements `spec.md` per `plan.md`.

Rules:
- One task at a time, in order, unless marked independent. Each task follows constitution §7 (implement → checks → separate self-review in `reviews/<id>.md` → fixes → report + commit message).
- **[owner]** marks a step that needs the owner to do something outside the code (create an account, paste a key). Instructions go to `docs/setup.md` first.
- A gate ends with a short report to the owner: what works, what was checked, known issues.

## Gate 1 — Skeleton and deploy

| ID | Task | Done when |
|---|---|---|
| G1-01 | Project init: Next.js 16, TypeScript strict, pnpm, ESLint, Vitest, `.gitignore`, `.nvmrc`, scripts `dev/build/typecheck/lint/test` | all scripts pass on an empty app |
| G1-02 | CI workflow (GitHub Actions): install, typecheck, lint, test, build; pnpm cache | green run on push |
| G1-03 | Env module: zod schema of all env vars, startup check, page listing what is missing | unit tests; missing var shows the page |
| G1-04 | Design tokens and Tailwind 4 theme: dark default, light, typography, focus ring, WCAG AA contrast check script | contrast check passes in CI |
| G1-05 | i18n: own module (`app/[lang]`, typed dictionaries, see plan.md), `/uk` and `/en`, language switch, choice stored in cookie, UK default | switch works, pages statically generated per locale |
| G1-06 | App shell: header, sidebar placeholder for course tree, keyboard navigation, skip link; dark/light theme toggle (`data-theme` on `<html>` set by a blocking inline script before paint, `suppressHydrationWarning`, pages stay static) | keyboard-only walkthrough works; no theme flash on reload |
| G1-07 | Runtime asset pipeline: script copies pinned runtime files into `public/rt/<name>/<version>/`, `immutable` cache headers | assets served locally with correct headers |
| G1-08 | **[owner]** Vercel project from GitHub repo; `docs/setup.md` Vercel section | site opens on the Vercel URL |
| G1-09 | Asset serving check on Vercel: 75 MB wasm served, compression and cache headers verified; fallback (pre-gzip + `DecompressionStream`) only if needed | measured download size and time recorded in `plan.md` §2.7 |

## Gate 2 — Runtimes for C/C++ and Linux

| ID | Task | Done when |
|---|---|---|
| G2-01 | `Runtime` interface, `Verdict`, metrics union, limits types | types compile; docs comments |
| G2-02 | Output comparators: lines (default: trailing spaces and blank lines ignored), exact, tokens, float tolerance, custom checker | unit tests |
| G2-03 | Wasm instrumenter (production version of the spike): work counter, stack tracking, bulk-memory weighting, work-budget trap | golden tests on known programs; invalid wasm rejected cleanly |
| G2-04 | Hidden harness: malloc accounting, heap cap, heap canaries, UBSan handlers with exact signatures, measurement markers for function tasks | unit tests: each UB kind reported with `file:line:col` (heap errors have no source location by design) |
| G2-05 | Compiler worker: lazy load of `@yowasp/clang` with progress, `-std`/`-O` flags, C and C++, diagnostics parser; support code (`src/runtime/wasm/support.ts`) compiled once as C with fixed flags (`-O2 -std=c11`, also linked into C++ programs) and cached as an object, then linked with the user's objects; a linker crash or a duplicate symbol against support code becomes CE ("reserved name"), never a rejected promise | compiles C89–C23, C++11–C++23 samples; diagnostics parsed with line/column |
| G2-06 | Run worker: WASI shim, stdin/stdout/stderr, limits (work, heap, output, call depth), faults → RE/MLE/TLE; implements the `clearn` imports (`ub`, `memory_limit`, `heap_limit` clamped to 0xFFFFFFFF, `region`); accepts exactly one region pair and only for function tasks (region events are untrusted: user code can send them); snapshots work and stack and lifts the budget before calling `__clearn_check_heap` | tests for each verdict path |
| G2-07 | Complexity classifier (time and memory) + stability test (same input → same class 20 runs) | spike table reproduced in tests |
| G2-08 | `Judge`: runs visible/hidden tests, computes verdict, runs generator sizes, compares to declared complexity | end-to-end test with a sample task |
| G2-09 | `WasmRuntime` assembled behind the interface: compile and run workers, compile time limit and run wall-clock backstop (terminate the worker → `wall-limit`, recreate it), queued calls; send a compiled `WebAssembly.Module` (or keep it in the run worker) so a submit compiles the program once; Node adapter so CI uses the same code | Node adapter gives the same results as in-thread runs (browser comparison of the same samples: G2-12) |
| G2-10 | Linux image build script (Docker): Alpine i386 + tcc + saved state; outputs into `public/rt/linux/<version>/`; decide where the image comes from during the Vercel build (not committed to git yet) | reproducible build; size recorded (decided: release asset of the public repo clearn-assets, sha256-pinned; docs/linux-image.md) |
| G2-11 | `LinuxRuntime`: v86 worker, restore from state, file upload into VM, compile with tcc, run with timeout and `ulimit`, collect exit/stdout/stderr/maxRSS | fork, pipe, TCP loopback, `poll` samples pass in the Node adapter (in the browser: G2-12) |
| G2-12 | Browser smoke tests (Playwright) for both runtimes in CI; wasm: `createWasmRuntime` (browser.ts) bundled by Turbopack, the worker-runtime.test.ts samples give the same results as the Node adapter, wall-limit recovery; linux: `createLinuxRuntime` (browser.ts) runs the linux.test.ts fork/pipe/TCP/poll sample | green in CI |

## Gate 3 — Editor, lessons, tasks, content pipeline

| ID | Task | Done when |
|---|---|---|
| G3-01 | Content schemas (zod) and `content-collections` config: lesson, task, hints, error mappings, reference data | invalid content fails the build with a clear message |
| G3-02 | UK/EN pairing and prerequisite-graph checks (no forward references) | failing fixtures fail the check |
| G3-03 | MDX components: code block (run, expected output; "open in editor" in G3-05), standard badge, "If something is unclear" (rendered by the page from prerequisites), "Differs on real hardware" note | rendered in a fixture lesson |
| G3-04 | Course tree, lesson page (static), prev/next, mark as read (local storage until Gate 4); content watch mode in `pnpm dev` (`builder.watch()`, problems printed, dev keeps running); links between lessons point to existing topics; Playwright: Run on a lesson code block shows the output and "matches" | navigation works by keyboard |
| G3-05 | Monaco editor component: lazy loaded, C/C++ highlighting, dark/light themes, reset to starter with confirmation; "Open in editor" on lesson code blocks (FR-LES-2) | lesson pages do not load Monaco |
| G3-06 | Completion and hover: reference data format, libc data for level 1 functions, keywords, snippets; clang semantic completion in the compiler worker | completion test in Playwright |
| G3-07 | Diagnostics: markers in the editor (clang columns are UTF-8 bytes: convert to UTF-16 for Monaco; diagnostics in files without a tab, e.g. sysroot headers, go to the output panel only), output panel, human explanation lookup, "Ask AI" placeholder | common error fixtures show explanations |
| G3-08 | Task page: statement, examples, run with custom stdin, submit, verdict panel, metrics vs reference ("Yours: O(n²), 4.2 MB. Ideal: …"), measurement error note | end-to-end with sample task |
| G3-09 | Hints (3 levels, on request, remembered locally until Gate 4), reference solution and note after AC | UI test |
| G3-10 | Multi-file tasks (file tabs), `-std` selector from the task's allowed list | sample multi-file task passes |
| G3-11 | Content verifier: native gcc+clang with `-Wall -Wextra -Wpedantic -fsanitize=address,undefined`, then target runtime; tasks: reference passes, wrong solutions fail, declared complexity confirmed (expected outputs at generator sizes come from running the reference, also on the task page); content-hash cache | CI job green on fixtures, red on broken fixtures |
| G3-12 | Search: index per locale at build, search dialog (keyboard) | finds fixture topics in both languages |
| G3-13 | Fixture content (1 topic, 2 tasks) used for tests; marked as fixture, not shown in production (level `00-fixture` with two lessons added in G3-04; tasks to add) | — |

## Gate 4 — Login, database, progress

| ID | Task | Done when |
|---|---|---|
| G4-01 | **[owner]** Neon project; `docs/setup.md` Neon section | `DATABASE_URL` set on Vercel |
| G4-02 | Drizzle schema and migrations (auth tables, `progress_topic`, `progress_task`, `submission`, `ai_usage`, `user_pref`), migrate on deploy; first variables in `ENV_SPEC`: `env()` becomes async with `await connection()` so static code cannot read env at build time; CI's e2e step gets dummy values for them (otherwise proxy answers 503 and Playwright's webServer check times out); delete the "Gate 1" env test, add a test that `env()` throws `EnvError` | migration runs in CI against a throwaway Neon branch or local Postgres |
| G4-03 | **[owner]** GitHub OAuth app; `docs/setup.md` section | keys set on Vercel |
| G4-04 | better-auth with GitHub, allowlist, sign-in page, access-denied page, sign-out; `proxy.ts` guard without DB round-trip | non-allowlisted account cannot enter; all API routes reject anonymous calls |
| G4-05 | Progress API and sync: read marks, solved, hints, drafts autosave (5 s debounce), language preference, last page | data survives another browser |
| G4-06 | Submissions: store on submit, history list per task, open past submission in editor | — |
| G4-07 | Progress overview per level, "continue where I left off" on home | — |
| G4-08 | JSON export of all user data | file downloads and re-reads |
| G4-09 | DB-down mode: lessons readable, notice shown, writes queued locally and retried | tested with DB URL pointing nowhere |

## Gate 5 — AI chat

| ID | Task | Done when |
|---|---|---|
| G5-01 | **[owner]** Keys for Gemini, Groq, Cloudflare, OpenRouter (no cards); `docs/setup.md` sections; verify limits in consoles and update `docs/costs.md` | keys set on Vercel |
| G5-02 | Provider adapters, chain from `AI_CHAIN`, per-call timeouts, fallback on 429/5xx/timeout, circuit breaker | unit tests with fake providers for every failure path |
| G5-03 | Route handler: auth check, daily cap from `ai_usage`, streaming | integration test |
| G5-04 | Context builder: project blurb, lesson/task excerpt, code, last verdict; trimmed to the smallest model context | unit tests on long inputs |
| G5-05 | Drawer UI: open/close by keyboard, streaming text, code formatting, language of answers = UI language, degraded message when all providers fail | Playwright test with all providers mocked down: rest of site unaffected |
| G5-06 | "Ask AI" from compile errors and verdicts; provider health-check endpoint | — |

## Gate 6 — STM32 emulator

| ID | Task | Done when |
|---|---|---|
| G6-01 | ARM toolchain assets: pinned `microbit-clang-wasm`, mirrored tarball, v6m picolibc sysroot from ATfE, ST CMSIS `stm32f072xb.h` + LL drivers (BSD-3) | `#include "stm32f0xx_ll_gpio.h"` compiles in the browser |
| G6-02 | Machine: STM32F072RB memory map (flash, SRAM, boot alias, peripheral bus), Cortex-M0 core from `rp2040js`, run loop with correct `wfi` wake-up, bus faults, HardFault reporting | core instruction tests + fault tests |
| G6-03 | RCC model (clock enables, reset values, SYSCLK settings used by tasks); access to an unclocked peripheral is reported | RM0091 register table tests |
| G6-04 | GPIO + EXTI models; pin timeline recorder; virtual button PC13, LED PA5 | blink and button-interrupt programs pass |
| G6-05 | USART model (polling and interrupts), console on USART2 | `printf` through LL and through registers |
| G6-06 | NVIC, SysTick, SCB integration; priorities; interrupt counts in metrics | interrupt tests |
| G6-07 | TIM models (basic, general purpose: update, compare, PWM output on pin timeline) | PWM duty-cycle test |
| G6-08 | SPI and I2C models with virtual devices (e.g. sensor, EEPROM) | LL driver read/write tests |
| G6-09 | DMA model (memory↔peripheral for USART/SPI, memory↔memory) | DMA transfer tests |
| G6-10 | bxCAN model with virtual bus (loopback, simulated second node) | send/receive/filter tests |
| G6-11 | ADC model with scripted input values | conversion tests |
| G6-12 | Validation suite: ST LL driver examples compiled and run on the models in CI | all pass |
| G6-13 | `EmulatorRuntime` behind the interface: compile, link with board support, run, metrics (cycles, flash, RAM, peak stack), emulator-only `observations` in `RunResult` (UART bytes, pin timeline, registers, interrupt counts) checked by the judge; cycle budget as normal end for embedded tasks | sample embedded task end-to-end in browser and Node |
| G6-14 | Assembly view for level 5: ARM Thumb output of the user's C for `-O0..-O3`, `-Os` | shown next to the editor |
| G6-15 | `docs/emulator.md`: per peripheral — what is exact, what is simplified | — |

## Gate 7 — Content

For each level: first task `L<n>-00` = full inventory (modules → topics → tasks with titles, declared complexity, runtime), sent to the owner as a readable list; then one task per topic (lesson UK+EN + its tasks), each through the full review cycle; last task `L<n>-99` = review of the whole level.

Volume: every topic ≥ 2 tasks (≥ 1 for conceptual topics), capstone task per level (spec §10).

| Level | Topics (from spec §10, final split in `L<n>-00`) |
|---|---|
| 1 Basics | build and compile; types and variables; operators; conditions and loops; functions; arrays; strings; pointers; structs and unions; dynamic memory; files; preprocessor; bitwise operations |
| 2 Language versions | C89/C90; C99; C11; C17; C23; standards in embedded practice |
| 3 Intermediate | function pointers; complex declarations; linked list; stack and queue; hash table; tree; headers and modularity; multi-file projects; `errno`; `const`/`restrict`/`volatile`/`static`; macros |
| 4 Advanced | memory model; alignment and padding; endianness; aliasing; UB and sanitizers; atomics and threads basics; `setjmp`/`longjmp` (does not link in the wasm toolchain: its examples run on the Linux runtime); defensive programming |
| 5 Optimization | complexity; cache and locality; memory-aware structures; fixed-point; code and stack size; compiler optimizations; reading assembly |
| 6 Embedded fundamentals (STM32) | MCU architecture; registers and MMIO; bit fields and masks; interrupts and NVIC; timers and SysTick; DMA; startup code; linker script; boot; debugging SWD/JTAG |
| 7 Protocols and systems (STM32) | ring buffer; byte-stream state machine; CRC; UART/SPI/I2C frames; CAN frames; MAVLink-like messages; PID; sensor filters; RTOS concepts (tasks, queues, semaphores, mutexes); secure communication basics |
| 8 Embedded Linux and networking | POSIX; files and descriptors; processes; threads; sockets; TCP/UDP; `select`/`poll`; drivers and device tree |
| 9 C++ for C developers | references and RAII; classes; `enum class` and namespaces; templates basics; `constexpr`; `std::array`/`span`/`string_view`; `extern "C"`; what to avoid on MCUs |

## Gate 8 — Final polish

| ID | Task | Done when |
|---|---|---|
| G8-01 | Performance audit against `plan.md` §3.8 budgets; fixes | budgets met, numbers recorded |
| G8-02 | Accessibility audit (keyboard, contrast, screen-reader labels) | issues fixed |
| G8-03 | Re-verify `docs/costs.md` (every service, limits, card status) | file updated with date |
| G8-04 | `docs/setup.md` full walkthrough from scratch | owner can follow it alone |
| G8-05 | Final deploy, smoke test of every level on Vercel, final report | owner confirms |
