import { expect, test } from "vitest";
import { setupRequiredResponse } from "./setup-page";

const problems = [
  { name: "DATABASE_URL", reason: "missing" as const, description: { uk: "рядок підключення Neon", en: "Neon connection string" } },
  { name: "AUTH_SECRET", reason: "invalid" as const, issue: "too_small", description: { uk: "секрет", en: "secret <b>" } },
];

test("responds 503, uncached, with each problem listed in both languages", async () => {
  const response = setupRequiredResponse(problems);
  expect(response.status).toBe(503);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
  const html = await response.text();
  expect(html.startsWith("<!doctype html>")).toBe(true);
  expect(html).toContain("<code>DATABASE_URL</code>");
  expect(html).toContain("рядок підключення Neon");
  expect(html).toContain("Neon connection string");
  expect(html).toContain("too_small");
  expect(html.match(/<h1>/g)).toHaveLength(1);
  expect(html).toContain('<section lang="en">');
});

test("escapes text from descriptions", async () => {
  const html = await setupRequiredResponse(problems).text();
  expect(html).toContain("secret &lt;b&gt;");
  expect(html).not.toContain("secret <b>");
});
