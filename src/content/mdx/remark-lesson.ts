/**
 * Remark plugin for lessons (compiled by content-collections.ts). Turns code blocks into <CodeBlock> elements with
 * their parsed options, and rejects what the lesson page could not render:
 *
 *   ```c run std=c11 runtime=linux     a complete program, run in the browser (FR-LES-2); must be followed by
 *   ```stdin                           (optional) its input, then
 *   ```output                          its expected output (may be empty)
 *   ```c fragment                      part of a program: shown, not run
 *   ```c run asm / ```c fragment asm   also offers its ARM Thumb assembly at -O0…-O3, -Os (level 5, FR-ED-6)
 *   ```sh / ```text / …                any other language: shown as is
 *
 * C and C++ blocks must say `run` or `fragment`. JSX may use only LESSON_COMPONENTS (and lowercase HTML elements).
 * Links to other lessons are written `[text](topic:basics/pointers/arrays)`; the topic must exist, and the link
 * becomes the page URL in the lesson's language.
 * Errors name the line; the content build adds the file.
 */
import { C_STANDARDS, CPP_STANDARDS } from "../../runtime/types.ts";
import { STANDARDS } from "../schemas.ts";

/** Components authors may write in lessons (src/content/mdx/components.tsx). */
export const LESSON_COMPONENTS = ["Standard", "RealHardware"] as const;
const RUNTIMES = ["wasm", "emulator", "linux"];
const PROGRAM_LANGUAGES = ["c", "cpp"];

type Node = {
  type: string;
  lang?: string | null;
  meta?: string | null;
  value?: string;
  url?: string;
  name?: string | null;
  children?: Node[];
  attributes?: { type: string; name: string; value: string | null }[];
  position?: { start: { line: number } };
};

/** "run std=c11 runtime=linux" → { flags: ["run"], options: { std: "c11", runtime: "linux" } }. */
function parseMeta(meta: string): { flags: string[]; options: Record<string, string> } {
  const flags: string[] = [];
  const options: Record<string, string> = {};
  for (const token of meta.trim().split(/\s+/).filter(Boolean)) {
    const [key, value] = token.split("=", 2) as [string, string | undefined];
    if (value === undefined) flags.push(key);
    else options[key] = value.replace(/^"(.*)"$/, "$1");
  }
  return { flags, options };
}

function element(name: string, attributes: Record<string, string | boolean | undefined>): Node {
  return {
    type: "mdxJsxFlowElement",
    name,
    children: [],
    attributes: Object.entries(attributes)
      .filter(([, value]) => value !== undefined && value !== false)
      .map(([key, value]) => ({ type: "mdxJsxAttribute", name: key, value: value === true ? null : String(value) })),
  };
}

export function remarkLesson(settings: { locale: string; topics: Set<string> }) {
  return (tree: Node) => {
    const problems: string[] = [];
    const at = (node: Node) => `line ${node.position?.start.line ?? "?"}`;

    function visit(parent: Node) {
      const children = parent.children ?? [];
      for (let i = 0; i < children.length; i++) {
        const node = children[i]!;
        if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
          const name = node.name ?? "";
          if (/^[A-Z]/.test(name) && !(LESSON_COMPONENTS as readonly string[]).includes(name)) {
            problems.push(`${at(node)}: unknown component <${name}> (lessons may use ${LESSON_COMPONENTS.map((c) => `<${c}>`).join(", ")})`);
          }
          const min = node.attributes?.find((a) => a.name === "min")?.value;
          if (name === "Standard" && !(STANDARDS as readonly string[]).includes(String(min))) problems.push(`${at(node)}: <Standard min="…"> needs a standard such as c99`);
        }
        if (node.type === "link" && node.url?.startsWith("topic:")) {
          const id = node.url.slice("topic:".length);
          if (!settings.topics.has(id)) problems.push(`${at(node)}: link to ${node.url}: no such topic`);
          node.url = `/${settings.locale}/learn/${id}`;
        }
        if (node.type !== "code") {
          visit(node);
          continue;
        }
        const lang = node.lang ?? "";
        const { flags, options } = parseMeta(node.meta ?? "");
        if (lang === "stdin" || lang === "output") {
          problems.push(`${at(node)}: a \`${lang}\` block belongs right after a \`run\` code block`);
          continue;
        }
        if (!PROGRAM_LANGUAGES.includes(lang)) {
          if (flags.length || Object.keys(options).length) problems.push(`${at(node)}: options are only for c and cpp blocks`);
          children[i] = element("CodeBlock", { lang: lang || "text", code: node.value ?? "" });
          continue;
        }
        const run = flags.includes("run");
        const asm = flags.includes("asm");
        if (run === flags.includes("fragment") || flags.some((f) => f !== "run" && f !== "fragment" && f !== "asm")) {
          problems.push(`${at(node)}: a ${lang} block is either \`${lang} run\` (a complete program with an output block) or \`${lang} fragment\``);
          continue;
        }
        for (const key of Object.keys(options)) if (key !== "std" && key !== "runtime") problems.push(`${at(node)}: unknown option ${key} (std, runtime)`);
        const standards: readonly string[] = lang === "c" ? C_STANDARDS : CPP_STANDARDS;
        if (options.std !== undefined && !standards.includes(options.std)) problems.push(`${at(node)}: ${options.std} is not a ${lang} standard`);
        if (lang === "cpp" && options.runtime === "linux") problems.push(`${at(node)}: the Linux runtime compiles C only`);
        if (options.runtime !== undefined && !RUNTIMES.includes(options.runtime)) problems.push(`${at(node)}: runtime is one of ${RUNTIMES.join(", ")}`);
        if (!run) {
          children[i] = element("CodeBlock", { lang, code: node.value ?? "", std: options.std, asm });
          continue;
        }
        // run: optional ```stdin, then a required ```output right after the program.
        let next = i + 1;
        let stdin: string | undefined;
        if (children[next]?.type === "code" && children[next]?.lang === "stdin") stdin = children[next++]!.value ?? "";
        const output = children[next];
        if (output?.type !== "code" || output.lang !== "output") {
          problems.push(`${at(node)}: a \`${lang} run\` block must be followed by its expected output in an \`output\` block`);
          continue;
        }
        const block = element("CodeBlock", { lang, code: node.value ?? "", std: options.std, runtime: options.runtime, run: true, stdin, expected: output.value ?? "", asm });
        children.splice(i, next - i + 1, block);
      }
    }

    visit(tree);
    if (problems.length > 0) throw new Error(problems.join("; "));
  };
}
