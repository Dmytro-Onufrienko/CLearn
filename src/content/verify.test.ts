// The content verifier on content trees: green on valid content, red with a clear message on each kind of mistake.
import { join } from "node:path";
import { afterEach, expect, test } from "vitest";
import { build, cleanTrees, lesson, TASK, task, TIMEOUT, TOPIC, validTree, type Tree } from "./test-tree";
import { lessonPrograms, verifyContent } from "./verify";

afterEach(cleanTrees);

async function verify(tree: Tree, cacheFile?: string) {
  const built = await build(tree);
  expect(built.problems).toEqual([]);
  const lines: string[] = [];
  const problems = await verifyContent({ generated: join(built.dir, ".content-collections", "generated"), native: false, cacheFile: cacheFile && join(built.dir, cacheFile), log: (l) => lines.push(l) });
  return { problems, lines, dir: built.dir };
}

const runLesson = (output: string) => `\`\`\`c run\n#include <stdio.h>\nint main(void) { puts("hi"); return 0; }\n\`\`\`\n\n\`\`\`output\n${output}\n\`\`\`\n`;

test("lesson programs: code, input and output blocks", () => {
  expect(lessonPrograms("```c run std=c99\nint main(void){}\n```\n\n```stdin\n\n```\n\n```output\nx\n```\n\n```c fragment\ny;\n```\n")).toEqual([
    { lang: "c", std: "c99", runtime: undefined, code: "int main(void){}\n", stdin: "\n", expected: "x\n" },
  ]);
});

test(
  "valid content passes, and unchanged items are skipped on the next run",
  async () => {
    const tree = { ...validTree(), [`${TOPIC}/lesson.uk.mdx`]: lesson("Привіт", "", runLesson("hi")), [`${TOPIC}/lesson.en.mdx`]: lesson("Hello", "", runLesson("hi")) };
    const first = await verify(tree, ".cache/v.json");
    expect(first.problems).toEqual([]);
    expect(first.lines.filter((l) => l.startsWith("ok:"))).toHaveLength(2);
    const lines: string[] = [];
    const again = await verifyContent({ generated: join(first.dir, ".content-collections", "generated"), native: false, cacheFile: join(first.dir, ".cache/v.json"), log: (l) => lines.push(l) });
    expect([again, lines]).toEqual([[], []]);
  },
  TIMEOUT,
);

const red: [string, (t: Tree) => Tree, RegExp][] = [
  ["a lesson's output block is wrong", (t) => ({ ...t, [`${TOPIC}/lesson.uk.mdx`]: lesson("Привіт", "", runLesson("bye")), [`${TOPIC}/lesson.en.mdx`]: lesson("Hello", "", runLesson("bye")) }), /lesson\.uk\.mdx \(program 1\): prints "hi\\n", the output block says "bye\\n"/],
  ["the reference fails a test", (t) => ({ ...t, [`${TASK}/reference/main.c`]: t[`${TASK}/wrong/minus/main.c`]! }), /01-sum-two: the reference gets WA on test 01 \(visible\)/],
  ["a wrong solution passes", (t) => ({ ...t, [`${TASK}/wrong/minus/main.c`]: t[`${TASK}/reference/main.c`]! }), /01-sum-two: wrong\/minus passes every test/],
  ["declared complexity differs from the measured one", (t) => ({ ...t, [`${TASK}/task.yaml`]: task("complexity: { sizes: [1, 2, 4, 8, 16], time: O(n), memory: O(1) }") }), /01-sum-two: declared time O\(n\), the reference measures O\(1\)/],
];
test.each(red)(
  "%s",
  async (_name, change, message) => {
    const { problems } = await verify(change(validTree()));
    expect(problems.join("\n")).toMatch(message);
  },
  TIMEOUT,
);

