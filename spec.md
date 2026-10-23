# Spec: CLearn

What the product does and how we know it is done. How it is built lives in `plan.md`. Governed by `constitution.md`.

Requirement keywords: **MUST** — required for completion; **SHOULD** — required unless it measurably complicates the UI (decision recorded in `plan.md`).

## 1. Overview

A private, desktop-only web service for learning C from zero to practical middle level for Ukrainian defense tech (UAV, radio, autopilots, embedded), with a short C++ track. Lessons with runnable examples, LeetCode-style tasks with verdicts and memory/complexity evaluation, tiered hints, and an AI chat drawer. Bilingual (UK/EN), dark theme by default, zero running cost.

## 2. Access

Owner decision 2026-10-23: no database and no sign-in service to set up. Access is one password; progress lives in the browser.
- **FR-ACC-1** MUST: every page except the password page requires the access password (env `ACCESS_PASSWORD`).
- **FR-ACC-2** MUST: a wrong password shows a clear message in both languages.
- **FR-ACC-3** MUST: all server endpoints (AI proxy) reject requests without a valid access cookie.
- **FR-ACC-4** MUST: access survives browser restarts; sign-out is available.

## 3. Navigation and layout

- **FR-NAV-1** MUST: a course tree: level → module → topic. Each topic shows its lesson and its tasks.
- **FR-NAV-2** MUST: progress markers in the tree (topic read, tasks solved / total).
- **FR-NAV-3** MUST: "previous / next topic" navigation following the curriculum order.
- **FR-NAV-4** MUST: search across topic titles and lesson text in the current language.
- **FR-NAV-5** SHOULD: bookmarks on topics and tasks.
- **FR-NAV-6** MUST: "continue where I left off" entry on the home page.
- **FR-NAV-7** MUST: full keyboard navigation; visible focus.

## 4. Languages and theme

- **FR-I18N-1** MUST: global UK/EN switch for UI and content; the choice persists across sessions (cookie).
- **FR-I18N-2** MUST: every lesson and task exists in both languages; code is identical in both.
- **FR-UI-1** MUST: minimal modern UI, dark theme by default. A light theme is SHOULD.
- **FR-UI-2** MUST: target viewport ≥ 1280 px wide. Narrower screens are not designed for.

## 5. Lessons

- **FR-LES-1** MUST: lesson structure: problem → minimal example → explanation → what breaks and why → common mistakes → summary → "If something is unclear" (links to prerequisite topics).
- **FR-LES-2** MUST: every code block shows its expected output and has a "Run" / "Open in editor" action.
- **FR-LES-3** MUST: standard-dependent content shows a badge with the minimum standard (e.g. `C99+`, `C23`).
- **FR-LES-4** MUST: emulator-based lessons state explicitly what differs on a real chip.
- **FR-LES-5** MUST: marking a lesson as read is explicit (a button), not inferred from scrolling.

## 6. Editor

- **FR-ED-1** MUST: Monaco editor with C and C++ syntax highlighting.
- **FR-ED-2** MUST: completion for C keywords, libc functions (with signatures), and snippets (loops, `main`, struct, switch, etc.); C++ keywords and the std subset used in level 9.
- **FR-ED-3** MUST: hover documentation for libc functions and keywords.
- **FR-ED-4** MUST: compiler diagnostics shown inline (squiggles at line/column) and in an output panel.
- **FR-ED-5** MUST: language standard selector (`-std=`) for the standards the chosen compiler supports; the default per task is defined by the task.
- **FR-ED-6** MUST: optimization level selector where relevant to the lesson (level 5: `-O0..-O3`, `-Os`) and an assembly output view for those lessons.
- **FR-ED-7** MUST: stdin input field for free runs.
- **FR-ED-8** MUST: code drafts autosave per task in the browser; moved between devices by export/import (FR-PRG-4).
- **FR-ED-9** MUST: "reset to starter template" with confirmation.
- **FR-ED-10** MUST: multi-file projects for topics that need them (headers, several `.c` files) — file tabs within one task.

## 7. Tasks

### 7.1 Task content
- **FR-TSK-1** MUST: each task has: statement, constraints, input/output examples, starter template, visible tests, hidden tests, input generator for multiple sizes, reference solution (hidden until solved), declared ideal time and memory complexity, tags, link to its topic, three hints.
- **FR-TSK-2** MUST: each task has at least one deliberately wrong solution in the repo that the tests reject (not shown to the user).
- **FR-TSK-3** MUST: task kinds: stdin/stdout program; function implementation with a hidden harness; embedded task (levels 6–7) checked through emulated peripherals (e.g. UART output, GPIO state, register values, interrupt timing).

### 7.2 Run and submit
- **FR-RUN-1** MUST: "Run" executes visible tests (or a custom stdin) and shows output.
- **FR-RUN-2** MUST: "Submit" executes visible + hidden tests and the complexity measurement, and stores the submission.
- **FR-RUN-3** MUST: verdicts: AC, WA (with the first failing visible test's input/expected/actual; hidden tests show only their index), CE (line, column, raw compiler message, human explanation), RE (signal/reason, e.g. segfault, abort, sanitizer report), MLE, TLE (only as an infinite-loop guard, not a quality criterion).
- **FR-RUN-4** MUST: user code never blocks the UI; a runaway run is terminated by limits.
- **FR-RUN-5** MUST: the same code gives the same verdict and complexity class on repeated submits.

### 7.3 Metrics and evaluation
- **FR-MET-1** MUST: peak memory (stack + heap), compared to the reference solution.
- **FR-MET-2** MUST: estimated time complexity and memory complexity classes (O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ)), obtained from runs on several generator sizes, compared to the declared ideal. Example: "Yours: O(n²), 4.2 MB. Ideal: O(n log n), 1.1 MB".
- **FR-MET-3** MUST: wall-clock time shown as reference information only.
- **FR-MET-4** MUST: the UI states the known error of the complexity estimate (method described in `plan.md`).
- **FR-MET-5** MUST (embedded tasks): flash and RAM size, peak stack usage, cycle count.

### 7.4 Hints and explanations
- **FR-HNT-1** MUST: three hint levels per task (direction → key idea → near-solution), revealed one at a time on request; revealed hints are remembered.
- **FR-HNT-2** MUST: compile errors show a human explanation next to the raw message for common errors (curated mapping, both languages); unknown errors offer "Ask AI".
- **FR-HNT-3** MUST: after AC, the reference solution and a short note on why it is ideal become available.

## 8. AI chat

- **FR-AI-1** MUST: slide-out drawer on lesson and task pages; can be opened/closed with the keyboard.
- **FR-AI-2** MUST: request context: short project description, current lesson text or task statement, current user code, last verdict — compressed to fit the smallest limit in the provider chain.
- **FR-AI-3** MUST: streaming responses, in the current UI language, short, giving a hint first rather than a full solution unless explicitly asked.
- **FR-AI-4** MUST: provider-agnostic, configurable fallback chain; automatic switch on 429, 5xx, timeout or exhausted quota; per-call timeouts; circuit breaker.
- **FR-AI-5** MUST: own daily request counter and limit, so provider quotas are never hit.
- **FR-AI-6** MUST: if all providers are unavailable, the drawer shows a short message; nothing else on the site is affected.
- **FR-AI-7** MUST: chat history is kept per page for the current session only (not persisted to DB).

## 9. Progress and history

- **FR-PRG-1** MUST: persisted in the browser: lessons read, tasks solved, revealed hints, code drafts, language preference, last visited page.
- **FR-PRG-2** MUST: submission history per task: code, verdict, metrics, timestamp; any past submission can be opened in the editor.
- **FR-PRG-3** MUST: progress overview per level (topics read, tasks solved).
- **FR-PRG-4** MUST: export of all progress and submissions as a JSON file and import of that file (backup, moving to another device or browser).

## 10. Curriculum

Grounded in vacancy research (DOU, Djinni, defense tech). The research is repeated at Gate 0 and stored in `docs/market-research.md`; this section is adjusted if the picture changed (change requires owner approval).

Each level = modules → topics. Each topic = one lesson + tasks. Volume target: **every topic has ≥ 2 tasks** (≥ 1 for purely conceptual topics such as standard history), with difficulty increasing within the topic. Each level ends with a capstone task combining its topics.

Runtime per level: WASM — levels 1–5, 9. Cortex-M emulator with STM32 peripherals — levels 6–7. Linux in the browser — level 8.

1. **Basics**: build and compile (`gcc`/`clang`, flags, warnings); types and variables; operators; conditions and loops; functions; arrays; strings; pointers; structs and unions; dynamic memory; files; preprocessor; bitwise operations.
2. **Language versions**: C89/C90, C99, C11, C17, C23 — what each added, why, practical effect, what breaks when switching standard, which standards embedded uses in practice. Tasks use the `-std=` selector.
3. **Intermediate**: function pointers; complex declarations; data structures (linked list, stack, queue, hash table, tree); modularity and headers; multi-file projects; errors and `errno`; `const` / `restrict` / `volatile` / `static`; macros.
4. **Advanced**: memory model; alignment and padding; endianness; aliasing; undefined behavior and sanitizers; atomics and thread basics; `setjmp`/`longjmp`; defensive programming.
5. **Optimization**: algorithmic complexity; cache and data locality; memory-aware data structures; fixed-point instead of float; code and stack size; what the compiler does (`-O0..-O3`, `-Os`); reading assembly output.
6. **Embedded fundamentals** (emulator): MCU architecture; registers and memory-mapped I/O; bit fields and masks; interrupts and NVIC; timers and SysTick; DMA; startup code; linker script; boot; debugging (SWD/JTAG, conceptually).
7. **Protocols and systems** (emulator): ring buffer; state machine for byte-stream parsing; CRC; UART/SPI/I2C frames; CAN frame pack/unpack; MAVLink-like message structure and parsing; PID controller; sensor filters; FreeRTOS concepts (tasks, queues, semaphores, mutexes) via own analog implementations; secure communication basics.
8. **Embedded Linux and networking**: POSIX; files and descriptors; processes and threads; sockets; TCP/UDP; `select`/`poll`; drivers and device tree (what and why). Topics the browser runtime cannot execute faithfully (real sockets, processes) state their limits explicitly; how they are executed is decided in `plan.md`.
9. **C++ for C developers**: references and RAII; classes, constructors/destructors; `enum class`; namespaces; template basics; `constexpr`; `std::array` / `std::span` / `std::string_view` without heap; `extern "C"`; what to avoid on MCUs (exceptions, RTTI, arbitrary allocation) and why.

The full topic and task inventory per level is produced in `tasks.md` (Gate 7) and approved level by level.

## 11. Non-functional requirements

- **NFR-1** Cost: zero; Cost guard per constitution §4, documented in `docs/costs.md`.
- **NFR-2** Performance: lesson pages are statically generated and load without the editor/compiler/emulator bundles. Typing in the editor has no perceptible lag. Compiler and emulator load lazily on pages with code; their cold-start time and size are measured at Gate 0 and budgets are set in `plan.md`.
- **NFR-3** Security: user code runs only inside a Web Worker sandbox with memory, time/fuel and output-size limits; AI keys never reach the browser; all server routes are auth-checked.
- **NFR-4** Reliability: the site works fully without the AI chat; browser storage that is unavailable (private mode) shows a notice, never a blank page.
- **NFR-5** Content quality: build fails on a missing UK/EN pair, a non-compiling example, a mismatch between declared and actual example output, or a reference solution failing its tests; every task has a deliberately wrong solution rejected by tests.
- **NFR-6** Operability: missing env variables produce a clear startup message naming what to fill in; provider health check exists; `docs/setup.md` gives step-by-step setup, ≤ 1 page per service.
- **NFR-7** Accessibility: keyboard navigation, WCAG AA contrast in the dark theme.
- **NFR-8** Browsers: latest Chrome, Firefox, Safari on desktop.

## 12. Data

Stored in the browser (localStorage, format in `plan.md` §3.6), exported/imported as one JSON file:
- progress — topics read; per task: solved, revealed hints, draft code;
- submissions — task, code, language standard, verdict, metrics (memory, complexity classes, time, cycles/flash/RAM for embedded), timestamp;
- preferences — language (cookie), last visited page.

Content (lessons, tasks, tests, reference and wrong solutions, hints, error-explanation mapping) lives in the repo.

## 13. Acceptance (definition of done)

The product is done when:
1. All 9 levels have full lessons and tasks in UK and EN, each level reviewed as a whole.
2. CI verifies every example and every task (reference passes, wrong solution fails, complexity confirmed).
3. Every FR marked MUST works on the deployed Vercel site; SHOULD items are either done or recorded as dropped in `plan.md` with a reason.
4. `docs/costs.md` is verified as of the final gate; the running cost is zero with no card attached anywhere.
5. `docs/setup.md` lets the owner set up the project from scratch without help.

## 14. Out of scope

Mobile layout; streaks and gamification; CMS; multi-user features (sharing, leaderboards, comments); paid services; persisting AI chat history; offline mode.

## 15. Open Questions

Technical questions (compiler, complexity measurement, emulator and ARM cross-compilation, DB, AI provider order) are resolved by Gate 0 spikes in `plan.md`.

For the owner:
- None blocking. Assumed defaults above (≥ 2 tasks per topic, capstone per level, chat history not persisted, JSON export) can be changed on approval of this spec.
