# Constitution: CLearn

Non-negotiable principles of the project. All other artifacts (`spec.md`, `plan.md`, `tasks.md`) and all code are subordinate to it. A decision that contradicts the constitution is rejected. The constitution changes only with the owner's explicit approval.

Source of requirements: `c-learning-sdd-prompt.md`.

## 1. Product and user

1. CLearn is a web service for learning C (plus C++ for C developers) from zero to practical middle level for Ukrainian defense tech: drones, radio systems, autopilots, embedded.
2. There is one user, the owner. Access to the whole site (lessons, tasks, chat, progress) is limited to GitHub accounts in an env allowlist. An unauthenticated visitor sees only the sign-in page.
3. We build one complete product with full content on all 9 levels. Gates are checkpoints for verification, not releases.
4. Desktop browser only. No mobile layout.
5. Out of scope: streaks, gamification, CMS, mobile.

## 2. Workflow (Spec-Driven Development)

1. Artifact order: `constitution.md` → `spec.md` → `plan.md` → `tasks.md` → implementation. Stop after each artifact until the owner approves.
2. Code and content are written only against the approved spec and a specific item in `tasks.md`.
3. Ambiguities are never resolved silently: they go to the "Open Questions" section of the relevant artifact or to the owner.
4. One `tasks.md` item at a time, one small logical change.

## 3. Correctness first

The owner does not know C and cannot verify technical correctness. Correctness is guaranteed by the verification process, not by trusting the author.

1. Every code example in lessons is compiled automatically (`gcc`/`clang`, `-Wall -Wextra -Wpedantic`, `-fsanitize=address,undefined`) and run; actual output matches the stated output.
2. Every task: the reference solution passes all tests; at least one deliberately wrong solution is caught by the tests; the stated ideal complexity is confirmed by measurement.
3. Claims about the standard, UB and compiler behavior cite a source (cppreference, ISO C draft with section number, compiler docs) in the review file.
4. An uncertain claim is marked `[verify]` and checked against a second source.
5. Anything the emulator does not reproduce faithfully is stated explicitly in the lesson: what differs on a real chip.
6. Complexity evaluation is deterministic: the same solution gets the same result on repeated runs. The method's error is described honestly.

## 4. Zero cost (Cost guard)

1. No paid services, no pay-as-you-go, no attached payment cards.
2. Every external service (hosting, DB, AI, auth, CDN, build) has a confirmed free tier without a card, recorded in `docs/costs.md` with source and check date.
3. A service that requires a card, or pauses or deletes data without notice, is not used.
4. If a decision would violate the Cost guard, work stops and the question goes to the owner.

## 5. Architectural invariants

1. UI and the task system depend only on the `Runtime` interface (compile, run, limits, metrics). Implementations: `WasmRuntime` (levels 1–5, 9), `EmulatorRuntime` (levels 6–7, a real Cortex-M core emulator with STM32 peripherals) and `LinuxRuntime` (level 8, a real Linux kernel in the browser).
2. User code runs only in a Web Worker with hard limits; the worker is terminated when a limit is exceeded.
3. The real Cortex-M emulator is never silently replaced by host-side peripheral simulation. If it is not feasible on free infrastructure, stop and ask the owner.
4. The AI chat is not a critical dependency: if all providers are down, the rest of the site works unchanged. Keys stay on the server. Providers and models are configuration, not code.
5. Maximum static generation. Heavy parts (Monaco, compiler, emulator) are lazy-loaded only where needed.
6. Content is MDX in the repo. Content and task schemas are validated at build time; the build fails on a missing UK/EN pair, a non-compiling example, or a reference solution that fails its own tests.
7. Everything that can be automated for the owner (migrations, env checks, health checks) is automated. A missing env variable produces a clear message saying what to fill in.
8. Baseline accessibility: keyboard navigation, sufficient contrast in the dark theme.

## 6. Content

1. No filler, no boilerplate intros, no "AI style", no pathos.
2. Topic structure: problem → minimal example → explanation → what breaks and why → common mistakes → summary → "If something is unclear" (prerequisites).
3. A term is introduced once, with an example. A new topic never relies on something not yet covered.
4. The Ukrainian version is natural language, not a calque. Code is identical in UK and EN.
5. Standard-dependent topics state which standard they require.
6. The model writes content; the owner only reviews.

## 7. Per-change process

1. Implement one `tasks.md` item.
2. Checks: typecheck, lint, tests, build.
3. Self-review as a separate pass (a separate subagent), recorded in `reviews/<task-id>.md`: issues found, what was fixed, what remains.
4. Fix findings and rerun checks; repeat self-review if fixes were substantial.
5. Only then: a short report to the owner and one commit message.
6. The model never runs `git commit` or `git push` and never creates branches or PRs. The owner commits.
7. Commit messages: Conventional Commits, English, first line ≤ 72 chars, optional short body. No review notes, no mention of the model.

## 8. Languages

- Code, identifiers, code comments, commit messages, and development artifacts (`constitution.md`, `spec.md`, `plan.md`, `tasks.md`, `reviews/`, `docs/`): English.
- Exception: `docs/setup.md` is written in Ukrainian, because the owner follows it step by step.
- UI and learning content: UK and EN.
- Reports to the owner in chat: Ukrainian.
