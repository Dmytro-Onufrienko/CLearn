import { describe, expect, it } from "vitest";
import { sectionProblems, structured } from "./statement-sections";

const doc = (...names: string[]) => names.map((n) => `## ${n}\n\ntext\n`).join("\n");

describe("statement template", () => {
  it("accepts the required sections in order, per kind and language", () => {
    expect(sectionProblems(doc("Що зробити", "Вхідні дані", "Вихідні дані", "Пояснення прикладу"), "stdin", "uk")).toEqual([]);
    expect(sectionProblems(doc("What to do", "What is given", "Input", "Output", "Example explained", "Edge cases"), "function", "en")).toEqual([]);
    expect(sectionProblems(doc("Що зробити", "Що вже є", "Що перевіряється"), "embedded", "uk")).toEqual([]);
  });

  it("names a missing, an unknown and a misplaced section", () => {
    expect(sectionProblems(doc("What to do", "Output", "Example explained"), "stdin", "en")).toEqual(['missing section "Input" (required for kind: stdin)']);
    expect(sectionProblems(doc("Що зробити", "Приклад", "Вхідні дані", "Вихідні дані", "Пояснення прикладу"), "stdin", "uk")[0]).toMatch(/unknown section "Приклад"/);
    expect(sectionProblems(doc("What to do", "Output", "Input", "Example explained"), "stdin", "en")).toEqual(["sections out of order: What to do → Input → Output → Example explained"]);
    expect(sectionProblems(doc("What to do", "Input", "Output", "Example explained"), "function", "en")).toEqual(['missing section "What is given" (required for kind: function)']);
  });

  it("tells a templated statement from free text", () => {
    expect(structured("## What to do\n\nx")).toBe(true);
    expect(structured("Print the sum. `## not a heading`")).toBe(false);
  });
});
