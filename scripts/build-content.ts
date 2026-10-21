// Builds the course content (content-collections.ts → .content-collections/generated) and stops on any invalid
// file (src/content/build.ts). Runs before `next dev`, `next build` and the typecheck. Optional argument: another
// config file (tests use content trees in temp folders).
import { join } from "node:path";
import { buildContent } from "../src/content/build.ts";

const config = process.argv[2] ?? join(import.meta.dirname, "..", "content-collections.ts");
const { problems, documents } = await buildContent(config);
if (problems.length > 0) {
  console.error(`content: ${problems.length} problem(s), the build stops:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`content: ${documents} documents`);
