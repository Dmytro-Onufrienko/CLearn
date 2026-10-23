// The access password (FR-ACC): without the cookie every page asks for it; a wrong one is refused; the right one
// opens the page that was asked for; sign-out locks the site again.
import { expect, test } from "@playwright/test";
import { E2E_PASSWORD } from "./password";

test.use({ storageState: { cookies: [], origins: [] } });

test("password page, wrong and right password, return to the page, sign out", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/loop");
  await expect(page).toHaveURL(/\/en\/access\?next=%2Fen%2Flearn%2Ffixture%2Fsample%2Floop$/);
  await page.getByLabel("Password").fill("not the password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Wrong password." })).toBeVisible();
  await page.getByLabel("Password").fill(E2E_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Loop" })).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/en\/access$/);
  await page.goto("/en");
  await expect(page).toHaveURL(/\/en\/access/);
});
