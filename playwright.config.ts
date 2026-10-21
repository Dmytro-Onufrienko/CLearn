import { defineConfig, devices } from "@playwright/test";

// Browser smoke tests (e2e/). They run against a production build made with NEXT_PUBLIC_CLEARN_SMOKE=1
// (`pnpm e2e:build`), on the three engines of NFR-8: Chrome (Chromium), Firefox, Safari (WebKit).
export default defineConfig({
  testDir: "e2e",
  timeout: 300_000,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: { baseURL: "http://localhost:3100" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: { command: "pnpm exec next start --port 3100", url: "http://localhost:3100/en", reuseExistingServer: !process.env.CI, timeout: 60_000 },
});
