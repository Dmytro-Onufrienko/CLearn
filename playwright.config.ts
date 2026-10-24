import { defineConfig, devices } from "@playwright/test";
import { E2E_PASSWORD } from "./e2e/password.ts";

// Browser smoke tests (e2e/). They run against a production build made with NEXT_PUBLIC_CLEARN_SMOKE=1
// (`pnpm e2e:build`), on the three engines of NFR-8: Chrome (Chromium), Firefox, Safari (WebKit).
export default defineConfig({
  testDir: "e2e",
  timeout: 300_000,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  globalSetup: "./e2e/global-setup.ts",
  use: { baseURL: "http://localhost:3100", storageState: "e2e/.auth.json" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: { command: "pnpm exec next start --port 3100", url: "http://localhost:3100/en/access", env: { ACCESS_PASSWORD: E2E_PASSWORD, GEMINI_API_KEY: "", GROQ_API_KEY: "", CLOUDFLARE_API_TOKEN: "", OPENROUTER_API_KEY: "" }, reuseExistingServer: !process.env.CI, timeout: 60_000 },
});
