import { createRequire } from "node:module";
import { configDefaults, defineConfig } from "vitest/config";

const require = createRequire(import.meta.url);

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    // Tests run server code outside React Server Components; resolve the marker to its no-op build.
    alias: { "server-only": require.resolve("next/dist/compiled/server-only/empty.js") },
  },
  test: {
    exclude: [...configDefaults.exclude, "spikes/**", ".next/**", "e2e/**", ".content-test/**"],
  },
});
