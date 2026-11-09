# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

CLearn is a single-user web course for learning C (plus C++ for C developers), aimed at Ukrainian defense tech (drones, radio, embedded). Next.js 16 (App Router, `cacheComponents`), React 19, Tailwind 4, content-collections + MDX, Monaco. Node 24, pnpm 11.

## Governing documents and process (from `constitution.md`, non-negotiable)

- Artifact order: `constitution.md` → `spec.md` → `plan.md` → `tasks.md` → code. Work on one `tasks.md` item at a time, only against the approved spec. Ambiguities go to the owner or the "Open Questions" section of the relevant artifact, never resolved silently.
- Per change: implement → typecheck, lint, test, build → a separate self-review pass (separate subagent) written to `reviews/<task-id>.md` → fix → short report plus one proposed commit message.
- **Never run `git commit` / `git push`, never create branches or PRs.** The owner commits. Commit messages: Conventional Commits, English, first line ≤ 72 chars, no mention of the model or review notes.
- Languages: code, comments, and dev artifacts (`spec.md`, `plan.md`, `tasks.md`, `reviews/`, `docs/`) in English, except `docs/setup.md` (Ukrainian). UI and course content in both UK and EN. **Chat reports to the owner in Ukrainian.**
- Cost guard: no paid services or services needing a card; every external service is recorded in `docs/costs.md`. If a decision would break this, stop and ask.
- The owner does not know C: correctness comes from automated verification (below), not trust. Uncertain technical claims are marked `[verify]`; standard/UB claims cite a source in the review file.

## Commands

```bash
pnpm dev                 # copies runtime assets, builds content, then content --watch + next dev
pnpm build               # assets + content + next build
pnpm typecheck           # builds content, next typegen, tsc --noEmit
pnpm lint                # eslint
pnpm test                # copies runtime assets, then vitest run
pnpm exec vitest run src/judge/compare.test.ts   # single test file (add -t "name" for one test)
node scripts/build-content.ts                    # build/validate content only; lists every problem with its file
pnpm verify-content      # compile & run every lesson example and task (native gcc/clang with sanitizers on Linux)
pnpm e2e:build && pnpm e2e                       # Playwright on chromium, firefox, webkit against `next start` :3100
pnpm e2e e2e/task.spec.ts --project=chromium     # single e2e spec / browser
```

- Vitest needs runtime assets in `public/rt/` (`node scripts/copy-runtime-assets.ts`, also run by `pnpm test`/`dev`/`build`).
- `verify-content` caches results in `.cache/verify-content.json`; `--native` / `--no-native` override native compiler use. It runs with `--no-memory-protection-keys` (V8 wasm crash on PKU CPUs).
- Content changes during `pnpm dev` may need a restart.
- CI (`.github/workflows/ci.yml`): typecheck → lint → test → verify-content → e2e:build → e2e.
- Env vars: `.env.example` (copy to `.env.local`). `ACCESS_PASSWORD` is required; a missing variable makes `proxy.ts` return a setup page (`src/env.ts`, `src/setup-page.ts`). AI keys are optional.

## Architecture

### Runtime abstraction (the core invariant)
UI and the judge depend only on the `Runtime` interface in `src/runtime/types.ts` (source of truth for the contract, faults/verdicts, metrics, limits). Three implementations, chosen per level by `runtime:` in `level.yaml`:
- `wasm/` — C/C++ compiled to WebAssembly with clang-in-wasm (`@yowasp/clang`), run under a WASI shim, instrumented for work/heap/stack metrics (levels 1–5, 9).
- `emulator/` — C compiled for Cortex-M0, run on an emulated STM32F072 (Nucleo-F072RB layout) with a hidden board support file; CMSIS/LL headers and an ARM sysroot come from `vendor/` (levels 6–7). Never replace it with host-side peripheral simulation.
- `linux/` — tcc inside a v86 Linux VM, fresh VM per compile/run (level 8). Image built by `scripts/build-linux-image.ts`.

Each runtime has `browser.ts` / `node.ts` entry points and `*.worker.ts`; user code only ever runs in a worker with hard limits (`worker-runtime.ts` queues calls and enforces time backstops). `page-runtimes.ts` lazily creates one runtime per kind per page. The Node entry points let tests and `verify-content` run the same runtimes outside the browser. Runtime assets are pinned and copied to versioned `public/rt/<name>/<version>/` (`src/runtime/assets.ts`, served immutable).

`src/judge/` runs tests, compares output (`compare.ts`: lines/exact/tokens/float/custom checker), and for wasm tasks measures complexity classes (`complexity.ts`, must be deterministic).

### Content pipeline
- Content lives in `content/levels/NN-level/NN-module/NN-topic/` (`NN-` prefix = order, rest = slug). Format is defined in `src/content/schemas.ts` (header comment documents the layout) and `content-collections.ts`; tree shape in `src/content/layout.ts`. `content/errors/*.yaml` maps compiler messages to explanations; `content/reference/*.yaml` feeds editor completion/hover.
- Every lesson needs both `lesson.uk.mdx` and `lesson.en.mdx` with identical code blocks, standard and prerequisites (`pairing.ts`). Prerequisites must be earlier topics.
- MDX code blocks (`src/content/mdx/remark-lesson.ts`): ```` ```c run std=c11 ```` is a complete program followed by optional ```` ```stdin ```` and required ```` ```output ````; ```` ```c fragment ```` is display-only. Every C/C++ block must be one of the two. `runtime=emulator|linux` overrides the level's runtime.
- A task folder (`tasks/NN-task/`) has `task.yaml`, `statement/hints/solution-note.{uk,en}.md`, `starter/`, `reference/`, `wrong/<variant>/` (must fail some test), optional `hidden/` (e.g. harness for function tasks) and `provided/` (read-only), `gen.ts` (complexity inputs), `tests/{visible,hidden}/NN.{in,out}`.
- The build fails on any schema/pairing problem; `verify-content` (`src/content/verify.ts`) checks lesson outputs, that references pass with the declared complexity, and that wrong solutions are rejected.
- `00-fixture` and `99-fixture-mcu` levels are test content (`fixture: true`), shown only in builds with `NEXT_PUBLIC_CLEARN_SMOKE=1` (used by e2e, along with `app/[lang]/smoke`).

### App, access, progress
- All pages live under `app/[lang]/` (`uk` default, `en`); content routes list every slug in `generateStaticParams` so unknown slugs hit the server-rendered `global-not-found.tsx`.
- `proxy.ts` (Next 16's replacement for middleware) checks env, gates everything except `/[lang]/access` and `/api/access` behind an HMAC cookie derived from `ACCESS_PASSWORD` (`src/access.ts`), and redirects locale-less URLs.
- No database: progress (read marks, quiz scores, solved, hints, drafts, submissions) is in localStorage via `src/progress/store.ts`, with JSON export/import.
- AI chat (`app/api/ai/route.ts`, `src/ai/`): a provider fallback chain configured by `AI_CHAIN` env, daily cap `AI_DAILY_LIMIT`. It must never be a critical dependency — the site works with all providers down; keys stay server-side.
- UI strings: `src/i18n/{en,uk}.ts`. Heavy parts (Monaco, compilers, emulator) are lazy-loaded only where needed; performance budgets are in `plan.md` §3.8.
