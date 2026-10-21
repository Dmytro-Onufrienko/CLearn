import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Local research spikes, not part of the product:
    "spikes/**",
    // Generated content (scripts/build-content.ts) and content build test trees:
    ".content-collections/**",
    ".content-test/**",
    // Third-party runtime files copied by scripts/copy-runtime-assets.ts:
    "public/rt/**",
  ]),
]);

export default eslintConfig;
