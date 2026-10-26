// The learning path (redesign §2–3): "check yourself" completes the theory, "Next" leads to the tasks, the next
// topic warns while the previous one is unfinished, a module test passes at 80%.
import { expect, test, type Page } from "@playwright/test";

/** Retries the first interaction until the page is hydrated (WebKit hydrates later). */
async function hydrated(page: Page, action: () => Promise<void>, done: () => Promise<void>) {
  await expect(async () => {
    await action();
    await done();
  }).toPass({ timeout: 30_000 });
}

test("check yourself, next step, the warning and a module test", async ({ page }) => {
  await page.goto("/en/learn/fixture/sample/hello");
  const quiz = page.getByRole("region", { name: "Check yourself" });
  const q1 = quiz.getByRole("listitem").filter({ hasText: "What does this program print?" });
  await hydrated(
    page,
    async () => {
      await q1.getByLabel("3.5").check();
      await q1.getByRole("button", { name: "Check" }).click();
    },
    () => expect(q1.getByText("Not yet")).toBeVisible({ timeout: 1000 }),
  );
  await q1.getByLabel("3", { exact: true }).check();
  await q1.getByRole("button", { name: "Check" }).click();
  await expect(q1.getByText("Dividing two integers gives an integer")).toBeVisible();

  const q2 = quiz.getByRole("listitem").filter({ hasText: "Which of these types" });
  await q2.getByLabel("int", { exact: true }).check();
  await q2.getByLabel("long", { exact: true }).check();
  await q2.getByRole("button", { name: "Check" }).click();
  const q3 = quiz.getByRole("listitem").filter({ hasText: "Which function prints" });
  await q3.getByLabel("Your answer").fill("  PRINTF ");
  await q3.getByRole("button", { name: "Check" }).click();
  await expect(quiz.getByText("All answers are correct")).toBeVisible();

  // The steps of the open topic in the course tree, the optional task marked; "Next" goes to the first task.
  const tree = page.getByRole("navigation", { name: "Course" });
  await expect(tree.getByRole("link", { name: /Array maximum · optional/ })).toBeVisible();
  await page.getByRole("link", { name: "Next: Task: Sum of n numbers →" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Sum of n numbers" })).toBeVisible();
  // A templated statement: the examples are the visible tests, "how it is checked" comes from the task.
  await expect(page.getByRole("heading", { name: "Example explained" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Examples" })).toBeVisible();
  await expect(page.getByText("Example 2")).toBeVisible();
  await expect(page.getByText("visible tests (the examples above) and 2 hidden")).toBeVisible();

  // The required task is not solved: the next topic warns and names it, "Continue anyway" hides the warning.
  await page.goto("/en/learn/fixture/sample/loop");
  const warning = page.getByRole("note");
  await expect(warning).toContainText('finishing "Hello" first');
  await expect(warning.getByRole("link", { name: "Sum of n numbers" })).toBeVisible();
  await warning.getByRole("button", { name: "Continue anyway" }).click();
  await expect(warning).toBeHidden();

  // A module test: 50% fails, 100% passes.
  await page.goto("/en/learn/fixture/sample/checkpoint");
  await expect(page.getByText("Module test", { exact: true })).toBeVisible();
  const test1 = page.getByRole("region", { name: "Questions" });
  await hydrated(
    page,
    async () => {
      await test1.getByLabel("2", { exact: true }).check();
      await test1.getByLabel("Your answer").fill("0");
    },
    () => expect(test1.getByLabel("2", { exact: true })).toBeChecked({ timeout: 1000 }),
  );
  await test1.getByRole("button", { name: "Submit" }).click();
  await expect(test1.getByText("Result: 50% (80% needed)")).toBeVisible();
  await test1.getByRole("button", { name: "Take again" }).click();
  await test1.getByLabel("1", { exact: true }).check();
  await test1.getByLabel("Your answer").fill("0");
  await test1.getByRole("button", { name: "Submit" }).click();
  await expect(test1.getByText("Result: 100% (80% needed) — the questions are passed")).toBeVisible();
});
