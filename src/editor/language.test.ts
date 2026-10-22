import { expect, test } from "vitest";
import { parseCompletions } from "../runtime/wasm/complete";
import { byteColumn, utf16Column } from "./language";

test("clang byte columns map to Monaco UTF-16 columns (Cyrillic, emoji)", () => {
  expect(utf16Column("int x;", 5)).toBe(5);
  expect(utf16Column('  puts("привіт"); y', 25)).toBe(19); // 6 Cyrillic letters are 12 bytes, 6 UTF-16 units
  expect(utf16Column("/* 🙂 */ z", 12)).toBe(10); // the emoji is 4 bytes, 2 units
  expect(byteColumn('  puts("привіт"); ')).toBe(25);
});

test("clang completion lines become items", () => {
  const out = ["COMPLETION: strlen : [#size_t#]strlen(<#const char *s#>)", "COMPLETION: x : [#int#]x", "COMPLETION: Pattern : [#size_t#]sizeof(<#expression-or-type#>)", "COMPLETION: NULL"].join("\n");
  expect(parseCompletions(out)).toEqual([
    { label: "strlen", detail: "size_t strlen(const char *s)", kind: "function" },
    { label: "x", detail: "int x", kind: "variable" },
  ]);
});
