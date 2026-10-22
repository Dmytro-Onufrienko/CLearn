// A fixture lesson using every lesson feature, built by the real content pipeline and rendered with the lesson
// components; and the lesson rules that stop the build.
import { MDXContent } from "@content-collections/mdx/react";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, test } from "vitest";
import { en } from "@/src/i18n/en";
import { build, cleanTrees, lesson, NEXT, TIMEOUT, validTree, yaml } from "../test-tree";
import type { RunResult } from "@/src/runtime/types";
import { CodeBlock, defaultStd, lessonComponents, standardName, UnclearSection } from "./components";
import { describeRun } from "./run-result";

afterEach(cleanTrees);

const FIXTURE = [
  "# Next",
  "",
  'Since <Standard min="c99" /> loops can declare their counter.',
  "",
  "```c run std=c99",
  '#include <stdio.h>\nint main(void) { int n; scanf("%d", &n); for (int i = 0; i < n; i++) printf("%d\\n", i); /* {} </x> ${x} `q` */ return 0; }',
  "```",
  "",
  "```stdin",
  "2",
  "```",
  "",
  "```output",
  "0\n1",
  "```",
  "",
  "```c fragment",
  "for (int i = 0; i < n; i++) {}",
  "```",
  "",
  "```sh",
  "clang -std=c99 main.c",
  "```",
  "",
  "<RealHardware>",
  "",
  "A real chip has no `printf` console.",
  "",
  "</RealHardware>",
  "",
].join("\n");

async function lessons(tree: Record<string, string>) {
  const result = await build(tree);
  const all = result.problems.length ? [] : ((await import(join(result.dir, ".content-collections/generated/allLessons.js"))).default as { topic: string; locale: string; body: string; runtime: string }[]);
  return { ...result, all };
}

test(
  "a fixture lesson renders: code, input, expected output, Run button, fragment note, standard badge, real-hardware note",
  async () => {
    const { problems, all } = await lessons({
      ...validTree(),
      [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "prerequisites: [basics/start/hello]\n", FIXTURE),
      [`${NEXT}/lesson.en.mdx`]: lesson("Next", "prerequisites: [basics/start/hello]\n", FIXTURE),
    });
    expect(problems).toEqual([]);
    const next = all.find((l) => l.topic === "basics/start/next" && l.locale === "en")!;
    const html = renderToStaticMarkup(<MDXContent code={next.body} components={lessonComponents({ t: en.lesson, editorT: en.editor, locale: "en", runtime: "wasm", std: "c17" })} />);
    expect(html).toContain('for (int i = 0; i &lt; n; i++) printf(&quot;%d\\n&quot;, i); /* {} &lt;/x&gt; ${x} `q` */ return 0; }');
    expect(html).toContain(`${en.lesson.input}</p><pre class="mt-1 overflow-x-auto rounded bg-surface p-3 font-mono text-sm">2</pre>`);
    expect(html).toContain(`${en.lesson.expectedOutput}</p><pre class="mt-1 overflow-x-auto rounded bg-surface p-3 font-mono text-sm">0\n1</pre>`);
    expect(html.match(new RegExp(`>${en.lesson.run}</button>`, "g"))).toHaveLength(1); // only the complete program
    expect(html).toContain(en.lesson.fragment);
    expect(html).toContain('data-lang="sh"');
    expect(html).toMatch(/<span title="Requires C99 or later"[^>]*>C99\+<\/span>/);
    expect(html).toContain(`${en.lesson.realHardware}</p>`);
    expect(html).toContain("<code>printf</code> console");
  },
  TIMEOUT,
);

test("the page's 'If something is unclear' section links the prerequisites", () => {
  const html = renderToStaticMarkup(<UnclearSection prerequisites={[{ id: "basics/start/hello", title: "Hello" }]} t={en.lesson} locale="en" />);
  expect(html).toContain(`<h2 class="text-xl font-semibold">${en.lesson.unclearTitle}</h2>`);
  expect(html).toContain('<a class="text-accent underline" href="/en/learn/basics/start/hello">Hello</a>');
  expect(renderToStaticMarkup(<UnclearSection prerequisites={[]} t={en.lesson} locale="en" />)).toBe("");
});

test("Run is offered where the code can run: emulator blocks wait for Gate 6, runtime= overrides the level", () => {
  const block = { lang: "c", code: "int main(void) {}", run: true, expected: "" } as const;
  const context = { t: en.lesson, editorT: en.editor, locale: "en", runtime: "emulator", std: "c17" } as const;
  expect(renderToStaticMarkup(<CodeBlock {...block} context={context} />)).toContain(en.lesson.emulatorLater);
  const overridden = renderToStaticMarkup(<CodeBlock {...block} runtime="wasm" context={context} />);
  expect(overridden).toContain(`>${en.lesson.run}</button>`);
  expect(overridden).not.toContain(en.lesson.emulatorLater);
});

test("a block without std= gets a standard of its own language", () => {
  expect([defaultStd("c", "c99"), defaultStd("cpp", "c99"), defaultStd("c", "c++20"), defaultStd("cpp", "c++20")]).toEqual(["c99", "c++17", "c17", "c++20"]);
});

test("run results: stdout compared by lines, stderr apart, faults in the page's language", () => {
  const result = (r: Partial<RunResult>): RunResult => ({ stdout: "", stderr: "", exitCode: 0, fault: null, metrics: null, ...r });
  expect(describeRun(result({ stdout: "0\n1  \n", stderr: "warn\n" }), "", "0\n1", en.lesson)).toEqual({ stdout: "0\n1  \n", stderr: "warn\n", note: null, matches: true });
  expect(describeRun(result({ stdout: "0\n2\n" }), "", "0\n1", en.lesson).matches).toBe(false);
  expect(describeRun(result({ stdout: "0\n1\n", exitCode: 3 }), "", "0\n1", en.lesson)).toMatchObject({ note: "Exit code: 3", matches: true });
  const ub = describeRun(result({ exitCode: null, fault: { type: "undefined-behavior", ub: { kind: "signed-integer-overflow", file: "main.c", line: 4 } } }), "", "", en.lesson);
  expect(ub).toMatchObject({ note: "Undefined behavior: signed-integer-overflow (main.c:4)", matches: false });
  expect(describeRun(result({ exitCode: null, fault: { type: "work-limit" } }), "", "", en.lesson).note).toBe(en.lesson.faults.timeLimit);
});

test("standard names", () => {
  expect(["c89", "c99", "gnu11", "c++17", "gnu++20"].map(standardName)).toEqual(["C89", "C99", "GNU C11", "C++17", "GNU C++20"]);
});

describe("lesson rules stop the build", () => {
  const both = (body: string) => ({ ...validTree(), [`${NEXT}/lesson.uk.mdx`]: lesson("Далі", "", body), [`${NEXT}/lesson.en.mdx`]: lesson("Next", "", body) });
  const cases: [string, Record<string, string>, RegExp][] = [
    ["a C block that is neither run nor fragment", both("```c\nint x;\n```\n"), /02-next\/lesson\.(uk|en)\.mdx: MDX does not compile: line 6: a c block is either `c run`/],
    ["a run block without its output", both("```c run\nint main(void) { return 0; }\n```\n"), /line 6: a `c run` block must be followed by its expected output/],
    ["an output block on its own", both("```output\n1\n```\n"), /line 6: a `output` block belongs right after a `run` code block/],
    ["an unknown option", both("```c run opt=O2\nint main(void) {}\n```\n\n```output\n```\n"), /line 6: unknown option opt/],
    ["an unknown standard", both("```c fragment std=c42\nint x;\n```\n"), /line 6: c42 is not a c standard/],
    ["a C++ standard on a C block", both("```c fragment std=c++17\nint x;\n```\n"), /line 6: c\+\+17 is not a c standard/],
    ["a C standard on a C++ block", both("```cpp fragment std=c17\nint x;\n```\n"), /line 6: c17 is not a cpp standard/],
    ["C++ on the Linux runtime", both("```cpp run runtime=linux\nint main() {}\n```\n\n```output\n```\n"), /line 6: the Linux runtime compiles C only/],
    [
      "a C++ program in a Linux level without runtime=wasm",
      { ...both("```cpp run\nint main() {}\n```\n\n```output\n```\n"), "content/levels/01-basics/level.yaml": yaml(["title: { uk: a, en: b }", "summary: { uk: a, en: b }", "runtime: linux"]) },
      /a `cpp run` block in this level needs runtime=wasm/,
    ],
    [
      "a real-hardware note that is only inside a code block",
      { ...both("```text\n<RealHardware>\n```\n"), "content/levels/01-basics/level.yaml": yaml(["title: { uk: a, en: b }", "summary: { uk: a, en: b }", "runtime: emulator"]) },
      /lessons of an emulator level say what differs on a real chip/,
    ],
    ["an unknown component", both("<Callout>x</Callout>\n"), /line 6: unknown component <Callout>/],
    ["a standard badge without a valid standard", both('<Standard min="c42" />\n'), /line 6: <Standard min="…"> needs a standard such as c99/],
    [
      "an emulator lesson without a real-hardware note",
      { ...both("Text\n"), "content/levels/01-basics/level.yaml": yaml(["title: { uk: a, en: b }", "summary: { uk: a, en: b }", "runtime: emulator"]) },
      /02-next\/lesson\.(uk|en)\.mdx: lessons of an emulator level say what differs on a real chip/,
    ],
  ];
  test.each(cases)(
    "%s",
    async (_name, tree, message) => {
      const { problems } = await build(tree);
      expect(problems.join("\n")).toMatch(message);
    },
    TIMEOUT,
  );
});
