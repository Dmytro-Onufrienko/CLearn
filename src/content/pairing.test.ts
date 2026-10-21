import { expect, test } from "vitest";
import { codeBlocks, codeDifference, prerequisiteProblems, topicOf } from "./pairing";

test("code blocks: backtick and tilde fences, info strings, longer fences around shorter ones", () => {
  const md = ["Text", "```c run expect=\"1\"", "int x;", "```", "~~~", "a", "~~~", "````md", "```c", "inner", "```", "````"].join("\n");
  expect(codeBlocks(md)).toEqual(['c run expect="1"\nint x;\n', "\na\n", "md\n```c\ninner\n```\n"]);
});

test("code blocks: indented fences (list items, MDX components), longer closing fences, an unclosed fence at the end", () => {
  expect(codeBlocks("1. Step\n\n   ```c\n   int x;\n     y;\n   ```\n")).toEqual(["c\nint x;\n  y;\n"]);
  expect(codeBlocks("```c\nx\n`````\nprose\n```c\ny\n```\n")).toEqual(["c\nx\n", "c\ny\n"]);
  expect(codeBlocks("text\n```c\nnever closed")).toEqual(["c\nnever closed\n"]);
  expect(codeBlocks("Inline ```code``` here")).toEqual([]);
});

test("sections (hints) are compared one by one: code cannot move between them", () => {
  const code = "```c\nx\n```\n";
  expect(codeDifference(["a", code, "b"], ["a", code, "b"])).toBeNull();
  expect(codeDifference(["a", code, "b"], ["a", "b", code])).toBe("hint 2: 1 code block(s) in the uk version, 0 in the en version");
});

test("code differences are named by position; prose may differ", () => {
  expect(codeDifference("Привіт\n```c\nx\n```\n", "Hello\n```c\nx\n```\n")).toBeNull();
  expect(codeDifference("```c\nx\n```\n```c\ny\n```\n", "```c\nx\n```\n```c\nz\n```\n")).toBe("code block 2 differs between the uk and en versions");
  expect(codeDifference("```c run\nx\n```\n", "```c\nx\n```\n")).toBe("code block 1 differs between the uk and en versions");
});

test("topic positions compare in course order across levels and modules", () => {
  const topics = new Map([topicOf("01-a/02-b/09-late"), topicOf("02-c/01-d/01-early")].map((t) => [t.id, t.position]));
  expect(prerequisiteProblems(topicOf("02-c/01-d/02-x"), ["a/b/late", "c/d/early"], topics)).toEqual([]);
  expect(prerequisiteProblems(topicOf("01-a/02-b/03-x"), ["c/d/early", "a/b/late", "a/b/late"], topics)).toEqual([
    "prerequisite c/d/early comes later in the course; a lesson can build only on earlier topics",
    "prerequisite a/b/late comes later in the course; a lesson can build only on earlier topics",
    "prerequisite a/b/late comes later in the course; a lesson can build only on earlier topics",
    "a prerequisite is listed twice",
  ]);
});
