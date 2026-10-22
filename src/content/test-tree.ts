/** Test helper: content trees in temp folders inside the project, built with the real content config. */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { buildContent } from "./build";

export const ROOT = join(import.meta.dirname, "..", "..");
export const TIMEOUT = 120_000;
export const TOPIC = "content/levels/01-basics/01-start/01-hello";
export const NEXT = "content/levels/01-basics/01-start/02-next";
export const CODE = "```c fragment\nint x = 0;\n```\n";
export const lesson = (title: string, extra = "", body = CODE) => `---\ntitle: ${title}\nsummary: x\n${extra}---\n\n${body}`;
export const TASK = `${TOPIC}/tasks/01-sum-two`;

export type Tree = Record<string, string>;

export const COMPLEXITY = "complexity: { sizes: [1, 2, 4, 8, 16], time: O(1), memory: O(1) }";
export const TASK_BASE = ["kind: stdin", "std: { default: c17, allowed: [c11, c17] }", "difficulty: 1", "files: [main.c]", COMPLEXITY];
export const task = (...lines: string[]) => yaml([...TASK_BASE.filter((l) => !lines.some((x) => x.split(":")[0] === l.split(":")[0])), ...lines]);

export const yaml = (lines: string[]) => `${lines.join("\n")}\n`;
export const hints = (n: number) => Array.from({ length: n }, (_, i) => `## Hint ${i + 1}\n\nText ${i + 1}.\n`).join("\n");

/** A complete, valid course with one topic and one task. */
export function validTree(): Tree {
  return {
    "content/levels/01-basics/level.yaml": yaml(["title: { uk: Основи, en: Basics }", "summary: { uk: Перші кроки, en: First steps }", "runtime: wasm"]),
    "content/levels/01-basics/01-start/module.yaml": yaml(["title: { uk: Початок, en: Start }"]),
    [`${TOPIC}/lesson.uk.mdx`]: "---\ntitle: Привіт\nsummary: Перша програма\nstandard: c99\n---\n\n# Привіт\n\n```c fragment\nint x = 0;\n```\n",
    [`${TOPIC}/lesson.en.mdx`]: "---\ntitle: Hello\nsummary: First program\nstandard: c99\n---\n\n# Hello\n\n```c fragment\nint x = 0;\n```\n",
    [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [basics/start/hello]\n"),
    [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/hello]\n"),
    [`${TASK}/task.yaml`]: yaml([...TASK_BASE, "limits: { wallMs: 2000 }", "tags: [io]"]),
    [`${TASK}/gen.ts`]: "export default (_n: number) => \"1 2\\n\";\n", // constant input: the reference is O(1)
    [`${TASK}/statement.uk.md`]: "---\ntitle: Сума двох\n---\n\nПрочитай два числа.\n",
    [`${TASK}/statement.en.md`]: "---\ntitle: Sum of two\n---\n\nRead two numbers.\n",
    [`${TASK}/hints.uk.md`]: hints(3),
    [`${TASK}/hints.en.md`]: hints(3),
    [`${TASK}/solution-note.uk.md`]: "Одне додавання.\n",
    [`${TASK}/solution-note.en.md`]: "One addition.\n",
    [`${TASK}/starter/main.c`]: "int main(void) { return 0; }\n",
    [`${TASK}/reference/main.c`]: '#include <stdio.h>\nint main(void) { int a, b; scanf("%d %d", &a, &b); printf("%d\\n", a + b); }\n',
    [`${TASK}/wrong/minus/main.c`]: '#include <stdio.h>\nint main(void) { int a, b; scanf("%d %d", &a, &b); printf("%d\\n", a - b); }\n',
    [`${TASK}/tests/visible/01.in`]: "1 2\n",
    [`${TASK}/tests/visible/01.out`]: "3\n",
    [`${TASK}/tests/hidden/01.in`]: "-5 5\n",
    [`${TASK}/tests/hidden/01.out`]: "0\n",
    "content/errors/declarations.yaml": yaml([
      "entries:",
      "  - id: undeclared",
      "    pattern: \"use of undeclared identifier '(.+)'\"",
      "    title: { uk: Невідоме імʼя, en: Unknown name }",
      "    explanation: { uk: Імʼя не оголошене., en: The name is not declared. }",
    ]),
    "content/reference/stdio.yaml": yaml([
      "header: stdio.h",
      "entries:",
      "  - name: printf",
      "    kind: function",
      "    signature: int printf(const char *format, ...)",
      "    summary: { uk: Форматований вивід, en: Formatted output }",
    ]),
  };
}

const dirs: string[] = [];
/** Removes the trees built so far (call in afterEach). */
export function cleanTrees() {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
}

/** Writes the tree next to a config that re-exports the real one, and builds it. */
export async function build(tree: Tree) {
  // Inside the project: the bundled config resolves its packages from node_modules here.
  mkdirSync(join(ROOT, ".content-test"), { recursive: true });
  const dir = mkdtempSync(join(ROOT, ".content-test", "tree-"));
  dirs.push(dir);
  for (const [path, content] of Object.entries(tree)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  mkdirSync(join(dir, "content/errors"), { recursive: true });
  mkdirSync(join(dir, "content/reference"), { recursive: true });
  const config = join(dir, "content-collections.ts");
  writeFileSync(config, `export { default } from ${JSON.stringify(join(ROOT, "content-collections.ts"))};\n`);
  return { dir, config, ...(await buildContent(config)) };
}

export const without = (tree: Tree, ...paths: string[]) => Object.fromEntries(Object.entries(tree).filter(([p]) => !paths.includes(p)));

