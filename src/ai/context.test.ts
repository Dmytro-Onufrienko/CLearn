import { describe, expect, it } from "vitest";
import { buildMessages, LIMITS, trim, type AiRequest } from "./context";

const base: AiRequest = { locale: "uk", page: { kind: "task", title: "Ring", text: "Statement" }, history: [], question: "Why?" };
const total = (req: AiRequest) => buildMessages(req).reduce((n, m) => n + m.content.length, 0);

describe("buildMessages", () => {
  it("puts the system prompt, page, code and verdict first and the question last", () => {
    const messages = buildMessages({ ...base, code: "int main(void) {}", verdict: "WA" });
    expect(messages.map((m) => m.role)).toEqual(["system", "user"]);
    expect(messages[0]!.content).toMatch(/українською/);
    expect(messages[0]!.content).toContain("Задача: Ring");
    expect(messages[0]!.content).toContain("int main(void) {}");
    expect(messages[0]!.content).toContain("WA");
    expect(messages[1]!.content).toBe("Why?");
    expect(buildMessages({ ...base, locale: "en" })[0]!.content).toMatch(/in English/);
  });

  it("stays within the budget for very long inputs", () => {
    const huge = "x".repeat(150_000);
    const req: AiRequest = { ...base, page: { ...base.page, text: huge }, code: huge, verdict: huge, question: huge, history: Array.from({ length: 50 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: "y".repeat(1000) })) };
    const budget = Object.values(LIMITS).reduce((a, b) => a + b, 0) + 2000; // + the system prompt and labels
    expect(total(req)).toBeLessThan(budget);
  });

  it("keeps the latest history that fits, in order", () => {
    const history = [
      { role: "user" as const, content: "old".repeat(2000) },
      { role: "assistant" as const, content: "recent answer" },
      { role: "user" as const, content: "latest question" },
    ];
    const messages = buildMessages({ ...base, history });
    expect(messages.slice(1, -1).map((m) => m.content)).toEqual(["recent answer", "latest question"]);
  });
});

describe("trim", () => {
  it("keeps short text, the start of long text, and both ends of long code", () => {
    expect(trim("short", 10)).toBe("short");
    expect(trim("abcdefghij", 4)).toBe("abcd\n[…]");
    expect(trim("abcdefghij", 4, true)).toBe("ab\n[…]\nij");
  });
});
