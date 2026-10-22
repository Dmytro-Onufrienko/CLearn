// Builds the course content (content-collections.ts → .content-collections/generated) and stops on any invalid
// file (src/content/build.ts). Runs before `next dev`, `next build` and the typecheck. `--watch` (used by `pnpm dev`)
// keeps rebuilding on changes and prints problems instead of stopping. Optional argument: another config file
// (tests use content trees in temp folders).
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { buildContent } from "../src/content/build.ts";
import { writeSearchIndex } from "../src/content/search-index.ts";

const watch = process.argv.includes("--watch");
const config = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? join(import.meta.dirname, "..", "content-collections.ts");
const root = join(config, "..");

/** Search index per language (G3-12) as static files (fixture topics flagged; the page hides them outside smoke builds). */
async function searchIndex() {
  const url = pathToFileURL(join(root, ".content-collections", "generated", "allLessons.js"));
  url.search = String(Date.now()); // fresh after each rebuild in watch mode
  const lessons = (await import(url.href)).default as Parameters<typeof writeSearchIndex>[1];
  writeSearchIndex(join(root, "public", "search"), lessons);
}

const report = async ({ problems, documents }: { problems: string[]; documents: number }) => {
  if (problems.length > 0) return console.error(`content: ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  await searchIndex();
  console.log(`content: ${documents} documents`);
};

const result = await buildContent(config, watch ? { onRebuild: (r) => void report(r) } : undefined);
await report(result);
if (!watch && result.problems.length > 0) {
  console.error("content: the build stops");
  process.exit(1);
}
