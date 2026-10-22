// Common mistakes compiled by the real compiler: each gets its human explanation (G3-07).
import { commands } from "@yowasp/clang";
import { expect, test } from "vitest";
import { compileWasm, type Toolchain } from "../runtime/wasm/compile";
import { explain } from "./explain";

const fixtures: [string, string][] = [
  ["undeclared-identifier", "int main(void) { return count; }"],
  ["missing-include", 'int main(void) { printf("hi"); return 0; }'],
  ["undeclared-function", "int main(void) { return helper(); }\nint helper(void) { return 0; }"],
  ["redefinition", "int main(void) { int x = 1; int x = 2; return x; }"],
  ["conflicting-types", "int f(int a);\ndouble f(int a) { return a; }\nint main(void) { return 0; }"],
  ["unknown-type", "int f(size_t n) { return (int)n; }\nint main(void) { return 0; }"],
  ["expected-semicolon", "int main(void) { int x = 1\n return x; }"],
  ["expected-expression", "int main(void) { int x = ; return x; }"],
  ["argument-count", "int add(int a, int b) { return a + b; }\nint main(void) { return add(1); }"],
  ["assign-to-const", "int main(void) { const int x = 1; x = 2; return x; }"],
  ["incompatible-pointer", "int main(void) { int x = 1; int *p = x; return *p; }"],
  ["format-mismatch", '#include <stdio.h>\nint main(void) { double d = 1.5; printf("%d\\n", d); return 0; }'],
  ["sign-compare", "int main(void) { unsigned u = 1; int i = -1; return i < u; }"],
  ["unused-variable", "int main(void) { int unused = 1; return 0; }"],
  ["uninitialized", "int main(void) { int x; return x; }"],
  ["missing-return", "int f(int a) { if (a) return 1; }\nint main(void) { return f(1); }"],
  ["assignment-in-condition", "int main(void) { int x = 0; if (x = 1) return 1; return 0; }"],
  ["array-past-end", "int main(void) { int a[3] = {0}; return a[3]; }"],
  ["undefined-symbol", "int helper(void);\nint main(void) { return helper(); }"],
];

test.each(fixtures)(
  "%s",
  async (id, source) => {
    const result = await compileWasm(commands as unknown as Toolchain, { files: [{ path: "main.c", content: source }], language: "c", std: "c17", optimization: "O1" });
    const found = result.diagnostics.map((d) => explain(d, "uk")?.id).filter(Boolean);
    expect(found, JSON.stringify(result.diagnostics.map((d) => [d.message, d.flag]))).toContain(id);
    const first = result.diagnostics.find((d) => explain(d, "en")?.id === id)!;
    expect(explain(first, "en")!.text.length).toBeGreaterThan(20);
  },
  300_000,
);
