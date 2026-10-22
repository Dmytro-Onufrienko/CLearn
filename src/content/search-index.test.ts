import { expect, test } from "vitest";
import { search } from "./search";
import { plainText } from "./search-index";

test("lesson text for search: no code, tags, link targets or markdown marks", () => {
  expect(plainText('# Title\n\nSee [the loop](topic:a/b/c) <Standard min="c99" /> **now**.\n\n```c run\nint secret;\n```\n')).toBe("Title See the loop now .");
});

test("search: every word must match, title matches first, with a snippet; Cyrillic is case-insensitive", () => {
  const entries = [
    { topic: "a/b/text", title: "Рядки", summary: "Масиви символів", text: "Цикл по символах рядка до нуля." },
    { topic: "a/b/loop", title: "Цикли", summary: "Повторення", text: "Цикл for повторює дію." },
  ];
  expect(search(entries, "цикл").map((r) => r.topic)).toEqual(["a/b/loop", "a/b/text"]);
  expect(search(entries, "цикл рядка").map((r) => r.topic)).toEqual(["a/b/text"]);
  expect(search(entries, "ЦИКЛ FOR")[0]).toMatchObject({ topic: "a/b/loop", snippet: "Цикл for повторює дію.…" });
  expect(search(entries, "  ")).toEqual([]);
});
