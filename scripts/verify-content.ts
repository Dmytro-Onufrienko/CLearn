// Verifies the built course content (src/content/verify.ts): lesson programs print their output blocks, task
// references pass with the declared complexity, wrong solutions are rejected. Native gcc/clang with sanitizers run
// on Linux (CI) or with --native. Results of unchanged items are cached in .cache/verify-content.json.
import { join } from "node:path";
import { verifyContent } from "../src/content/verify.ts";

const root = join(import.meta.dirname, "..");
const native = process.argv.includes("--native") || (process.platform === "linux" && !process.argv.includes("--no-native"));
const problems = await verifyContent({
  generated: join(root, ".content-collections", "generated"),
  native,
  cacheFile: join(root, ".cache", "verify-content.json"),
  log: (line) => console.log(`verify: ${line}`),
});
if (problems.length > 0) {
  console.error(`verify: ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`verify: content is correct${native ? " (native compilers included)" : ""}`);
