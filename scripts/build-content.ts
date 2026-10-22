// Builds the course content (content-collections.ts → .content-collections/generated) and stops on any invalid
// file (src/content/build.ts). Runs before `next dev`, `next build` and the typecheck. `--watch` (used by `pnpm dev`)
// keeps rebuilding on changes and prints problems instead of stopping. Optional argument: another config file
// (tests use content trees in temp folders).
import { join } from "node:path";
import { buildContent } from "../src/content/build.ts";

const watch = process.argv.includes("--watch");
const config = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? join(import.meta.dirname, "..", "content-collections.ts");
const report = ({ problems, documents }: { problems: string[]; documents: number }) =>
  problems.length > 0 ? console.error(`content: ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`) : console.log(`content: ${documents} documents`);

const result = await buildContent(config, watch ? { onRebuild: report } : undefined);
report(result);
if (!watch && result.problems.length > 0) {
  console.error("content: the build stops");
  process.exit(1);
}
