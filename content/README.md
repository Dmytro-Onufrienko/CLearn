# Course content

Format and rules: `src/content/schemas.ts` (layout in its header comment, fields with comments) and
`content-collections.ts` (which files each collection reads, task folder checks). `node scripts/build-content.ts`
builds the content and lists every problem with its file; `pnpm dev`, `pnpm build` and `pnpm typecheck` run it first.
Content changes during `pnpm dev` need a restart of `pnpm dev`.
