// Content trees in temp folders, built with the real config: valid content builds, every kind of mistake stops the
// build with a message naming the file and the problem.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, test } from "vitest";
import { buildContent } from "./build";

const ROOT = join(import.meta.dirname, "..", "..");
const TIMEOUT = 120_000;
const TOPIC = "content/levels/01-basics/01-start/01-hello";
const NEXT = "content/levels/01-basics/01-start/02-next";
const CODE = "```c\nint main(void) { return 0; }\n```\n";
const lesson = (title: string, extra = "", body = CODE) => `---\ntitle: ${title}\nsummary: x\n${extra}---\n\n${body}`;
const TASK = `${TOPIC}/tasks/01-sum-two`;

type Tree = Record<string, string>;

const COMPLEXITY = "complexity: { sizes: [1, 2, 4, 8, 16], time: O(1), memory: O(1) }";
const TASK_BASE = ["kind: stdin", "std: { default: c17, allowed: [c11, c17] }", "difficulty: 1", "files: [main.c]", COMPLEXITY];
const task = (...lines: string[]) => yaml([...TASK_BASE.filter((l) => !lines.some((x) => x.split(":")[0] === l.split(":")[0])), ...lines]);

const yaml = (lines: string[]) => `${lines.join("\n")}\n`;
const hints = (n: number) => Array.from({ length: n }, (_, i) => `## Hint ${i + 1}\n\nText ${i + 1}.\n`).join("\n");

/** A complete, valid course with one topic and one task. */
function validTree(): Tree {
  return {
    "content/levels/01-basics/level.yaml": yaml(["title: { uk: Основи, en: Basics }", "summary: { uk: Перші кроки, en: First steps }", "runtime: wasm"]),
    "content/levels/01-basics/01-start/module.yaml": yaml(["title: { uk: Початок, en: Start }"]),
    [`${TOPIC}/lesson.uk.mdx`]: "---\ntitle: Привіт\nsummary: Перша програма\nstandard: c99\n---\n\n# Привіт\n\n```c\nint main(void) { return 0; }\n```\n",
    [`${TOPIC}/lesson.en.mdx`]: "---\ntitle: Hello\nsummary: First program\nstandard: c99\n---\n\n# Hello\n\n```c\nint main(void) { return 0; }\n```\n",
    [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [basics/start/hello]\n"),
    [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/hello]\n"),
    [`${TASK}/task.yaml`]: yaml([...TASK_BASE, "limits: { wallMs: 2000 }", "tags: [io]"]),
    [`${TASK}/gen.ts`]: "export default (n: number) => `${n} ${n}\\n`;\n",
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
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

/** Writes the tree next to a config that re-exports the real one, and builds it. */
async function build(tree: Tree) {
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

const without = (tree: Tree, ...paths: string[]) => Object.fromEntries(Object.entries(tree).filter(([p]) => !paths.includes(p)));

test(
  "valid content builds: lessons compiled, tasks with their tests, hints split, derived ids",
  async () => {
    const { dir, problems, documents } = await build(validTree());
    expect(problems).toEqual([]);
    expect(documents).toBe(15); // level, module, 4 lessons, task, 2 × (statement, hints, note), errors, reference
    const generated = (name: string) => readFileSync(join(dir, ".content-collections/generated", `${name}.js`), "utf8");
    expect(generated("allTasks")).toContain('"id": "basics/start/hello/sum-two"');
    expect(generated("allTasks")).toContain('"order": 1');
    expect(generated("allTasks")).toMatch(/"comparator": \{\s*"kind": "lines"\s*\}/);
    expect(generated("allTasks")).toContain('"wallMs": 2000');
    expect(generated("allTasks")).toContain('"memoryBytes": 67108864'); // default filled in
    expect(generated("allLessons")).toContain('"topic": "basics/start/hello"');
    expect(generated("allHints")).toContain('"title": "Hint 3"');
  },
  TIMEOUT,
);

describe("invalid content stops the build, naming the file and the problem", () => {
  const cases: [string, (tree: Tree) => Tree, RegExp][] = [
    ["folder without an order number", (t) => Object.fromEntries(Object.entries(t).map(([p, c]) => [p.replace("01-start", "start"), c])), /folder "start" must be named NN-slug/],
    ["lesson without a summary", (t) => ({ ...t, [`${TOPIC}/lesson.en.mdx`]: "---\ntitle: Hello\n---\n\nText\n" }), /lesson\.en\.mdx.*summary/s],
    ["lesson file in another language", (t) => ({ ...t, [`${TOPIC}/lesson.de.mdx`]: "---\ntitle: Hallo\nsummary: x\n---\n\nText\n" }), /01-hello\/lesson\.de\.mdx: unexpected here \(a topic holds lesson\.uk\.mdx, lesson\.en\.mdx, tasks\/\)/],
    ["unknown field in a lesson", (t) => ({ ...t, [`${TOPIC}/lesson.uk.mdx`]: "---\ntitle: Привіт\nsummary: x\nauthor: me\n---\n\nText\n" }), /lesson\.uk\.mdx.*author/s],
    ["MDX that does not compile", (t) => ({ ...t, [`${TOPIC}/lesson.uk.mdx`]: "---\ntitle: Привіт\nsummary: x\n---\n\n<Broken\n" }), /01-hello\/lesson\.uk\.mdx: MDX does not compile: /],
    ["level title in one language only", (t) => ({ ...t, "content/levels/01-basics/level.yaml": yaml(["title: { uk: Основи }", "summary: { uk: a, en: b }", "runtime: wasm"]) }), /level\.yaml.*title.*en/s],
    ["limit of the wrong type", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("limits: { wallMs: fast }") }), /task\.yaml.*wallMs/s],
    ["default standard not allowed", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("std: { default: c23, allowed: [c17] }") }), /std\.default must be one of std\.allowed/],
    ["C++ standard in a C task", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("std: { default: c17, allowed: [c17, c++20] }") }), /c\+\+20 is not a c standard/],
    ["complexity with four sizes", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("complexity: { sizes: [1, 2, 4, 8], time: O(n), memory: O(1) }") }), /at least 5 sizes/],
    ["missing reference file", (t) => without(t, `${TASK}/reference/main.c`), /01-sum-two\/task\.yaml: reference\/ must hold exactly the editable files \(main\.c\), found: nothing/],
    ["no wrong solution", (t) => without(t, `${TASK}/wrong/minus/main.c`), /missing wrong\/<variant>\/ \(at least one deliberately wrong solution/],
    ["test input without output", (t) => without(t, `${TASK}/tests/hidden/01.out`), /missing tests\/hidden\/01\.out \(pair of 01\.in\)/],
    ["no hidden tests", (t) => without(t, `${TASK}/tests/hidden/01.out`, `${TASK}/tests/hidden/01.in`), /at least one hidden test/],
    ["statement in one language only", (t) => without(t, `${TASK}/statement.en.md`), /missing statement\.en\.md/],
    ["function task without a harness", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("kind: function") }), /missing hidden\/<harness>\.c/],
    ["custom comparator without a checker", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("comparator: custom") }), /missing checker\.ts/],
    ["two hints instead of three", (t) => ({ ...t, [`${TASK}/hints.en.md`]: hints(2) }), /hints\.en\.md.*expected exactly 3 "## " sections with text, found 2/s],
    ["error mapping with a broken pattern", (t) => ({ ...t, "content/errors/declarations.yaml": yaml(["entries:", "  - id: x", '    pattern: "([a-z"', "    title: { uk: a, en: b }", "    explanation: { uk: a, en: b }"]) }), /declarations\.yaml.*not a valid regular expression/s],
    ["reference entry without English", (t) => ({ ...t, "content/reference/stdio.yaml": yaml(["header: stdio.h", "entries:", "  - name: puts", "    kind: function", "    summary: { uk: Рядок }"]) }), /stdio\.yaml.*en/s],
    ["empty file", (t) => ({ ...t, [`${TASK}/hints.en.md`]: "" }), /01-sum-two\/hints\.en\.md: the file is empty/],
    ["task.yml instead of task.yaml", (t) => ({ ...without(t, `${TASK}/task.yaml`), [`${TASK}/task.yml`]: task() }), /01-sum-two: missing task\.yaml[\s\S]*task\.yml: unexpected here/],
    ["lesson without a language", (t) => ({ ...t, [`${TOPIC}/lesson.mdx`]: "x" }), /01-hello\/lesson\.mdx: unexpected here/],
    ["statement with the wrong extension", (t) => ({ ...t, [`${TASK}/statement.en.mdx`]: "x" }), /statement\.en\.mdx: unexpected here/],
    ["lesson one folder too deep", (t) => ({ ...t, [`${TOPIC}/extra/lesson.en.mdx`]: "x" }), /01-hello\/extra: unexpected here/],
    ["topic without its lessons", (t) => without(t, `${TOPIC}/lesson.uk.mdx`), /01-hello: missing lesson\.uk\.mdx/],
    ["level folder without level.yaml", (t) => without(t, "content/levels/01-basics/level.yaml"), /content\/levels\/01-basics: missing level\.yaml/],
    ["two folders with the same number", (t) => ({ ...t, "content/levels/01-basics/01-again/module.yaml": yaml(["title: { uk: a, en: b }"]) }), /01-basics\/01-start: same number as 01-again/],
    ["two folders with the same slug", (t) => ({ ...t, "content/levels/02-basics/level.yaml": t["content/levels/01-basics/level.yaml"]! }), /02-basics: same slug as 01-basics/],
    ["stray file in a task", (t) => ({ ...t, [`${TASK}/notes.txt`]: "x" }), /01-sum-two\/notes\.txt: unexpected here/],
    ["extra file in starter/", (t) => ({ ...t, [`${TASK}/starter/util.c`]: "x" }), /starter\/ must hold exactly the editable files \(main\.c\), found: main\.c, util\.c/],
    ["wasm task without complexity", (t) => ({ ...without(t, `${TASK}/gen.ts`), [`${TASK}/task.yaml`]: yaml(TASK_BASE.filter((l) => l !== COMPLEXITY)) }), /tasks of a wasm level declare complexity/],
    ["embedded task on a wasm level", (t) => ({ ...without(t, `${TASK}/gen.ts`), [`${TASK}/task.yaml`]: yaml(["kind: embedded", ...TASK_BASE.slice(1, -1)]) }), /kind: embedded needs an emulator level \(this level runs on wasm\)/],
    ["text before the first hint", (t) => ({ ...t, [`${TASK}/hints.uk.md`]: `Intro\n\n${hints(3)}` }), /hints\.uk\.md.*text before the first "## " section/s],
    ["prerequisite that is not a topic", (t) => ({ ...t, [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [basics/start/missing]\n"), [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/missing]\n") }), /02-next\/lesson\.uk\.mdx: prerequisite basics\/start\/missing is not a topic of the course/],
    ["prerequisite that comes later", (t) => ({ ...t, [`${TOPIC}/lesson.uk.mdx`]: lesson("Привіт", "prerequisites: [basics/start/next]\n"), [`${TOPIC}/lesson.en.mdx`]: lesson("Hello", "prerequisites: [basics/start/next]\n") }), /01-hello\/lesson\.uk\.mdx: prerequisite basics\/start\/next comes later in the course/],
    ["prerequisite in a later level", (t) => ({ ...t, "content/levels/02-more/level.yaml": t["content/levels/01-basics/level.yaml"]!, "content/levels/02-more/01-m/module.yaml": yaml(["title: { uk: a, en: b }"]), "content/levels/02-more/01-m/01-t/lesson.uk.mdx": lesson("a"), "content/levels/02-more/01-m/01-t/lesson.en.mdx": lesson("a"), [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [more/m/t]\n"), [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [more/m/t]\n") }), /prerequisite more\/m\/t comes later/],
    ["topic as its own prerequisite", (t) => ({ ...t, [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [basics/start/next]\n"), [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/next]\n") }), /prerequisite basics\/start\/next is the topic itself/],
    ["prerequisites differ between languages", (t) => ({ ...t, [`${NEXT}/lesson.en.mdx`]: lesson("Next") }), /02-next\/lesson\.en\.mdx: prerequisites differs from lesson\.uk\.mdx/],
    ["standard differs between languages", (t) => ({ ...t, [`${NEXT}/lesson.en.mdx`]: lesson("Next", "standard: c11\nprerequisites: [basics/start/hello]\n") }), /02-next\/lesson\.en\.mdx: standard differs from lesson\.uk\.mdx/],
    ["code differs between languages", (t) => ({ ...t, [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/hello]\n", "```c\nint main(void) { return 1; }\n```\n") }), /02-next\/lesson\.en\.mdx: code block 1 differs between the uk and en versions/],
    ["a code block missing in one language", (t) => ({ ...t, [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/hello]\n", "No code.\n") }), /1 code block\(s\) in the uk version, 0 in the en version/],
    ["statement examples differ", (t) => ({ ...t, [`${TASK}/statement.uk.md`]: "---\ntitle: Сума\n---\n\n```\n1 2\n```\n", [`${TASK}/statement.en.md`]: "---\ntitle: Sum\n---\n\n```\n1 3\n```\n" }), /01-sum-two\/statement\.en\.md: code block 1 differs/],
    ["hint code differs", (t) => ({ ...t, [`${TASK}/hints.en.md`]: `${hints(2)}\n## Hint 3\n\n\`\`\`c\nx++;\n\`\`\`\n` }), /01-sum-two\/hints\.en\.md: hint 3: 0 code block\(s\) in the uk version, 1 in the en version/],
    ["code inside an MDX component differs", (t) => ({ ...t, [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [basics/start/hello]\n", `${CODE}\n<details>\n\n  \`\`\`c\n  x = 1;\n  \`\`\`\n\n</details>\n`), [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/hello]\n", `${CODE}\n<details>\n\n  \`\`\`c\n  x = 2;\n  \`\`\`\n\n</details>\n`) }), /02-next\/lesson\.en\.mdx: code block 2 differs/],
    ["YAML that does not parse", (t) => ({ ...t, [`${TASK}/task.yaml`]: "kind: [stdin\n" }), /task\.yaml: cannot parse/],
  ];
  test.each(cases)(
    "%s",
    async (_name, change, message) => {
      const { problems } = await build(change(validTree()));
      expect(problems.join("\n")).toMatch(message);
    },
    TIMEOUT,
  );

  test(
    "dot files (.DS_Store, .gitkeep) are ignored",
    async () => {
      const { problems } = await build({ ...validTree(), [`${TASK}/tests/visible/.DS_Store`]: "x", "content/levels/.gitkeep": "" });
      expect(problems).toEqual([]);
    },
    TIMEOUT,
  );

  test(
    "the build script exits with status 1 and prints the problems",
    async () => {
      const { config } = await build(without(validTree(), `${TASK}/reference/main.c`));
      let output = "";
      let status = 0;
      try {
        execFileSync("node", [join(ROOT, "scripts/build-content.ts"), config], { stdio: "pipe" });
      } catch (error) {
        const failed = error as { status: number; stderr: Buffer };
        status = failed.status;
        output = failed.stderr.toString();
      }
      expect(status).toBe(1);
      expect(output).toMatch(/content: 1 problem\(s\), the build stops:\n {2}- .*reference\/ must hold exactly the editable files/);
    },
    TIMEOUT,
  );
});
