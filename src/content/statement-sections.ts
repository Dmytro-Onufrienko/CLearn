/**
 * The template of a task statement (redesign §5): `## ` sections with fixed names, in a fixed order. Examples and
 * "how it is checked" are not written in the statement: the task page shows the visible tests and the test counts.
 * Statements without any `## ` heading are the old free-form text; they are rewritten level by level.
 */
export const SECTIONS = {
  what: { uk: "Що зробити", en: "What to do" },
  given: { uk: "Що вже є", en: "What is given" },
  input: { uk: "Вхідні дані", en: "Input" },
  output: { uk: "Вихідні дані", en: "Output" },
  checked: { uk: "Що перевіряється", en: "What is checked" },
  example: { uk: "Пояснення прикладу", en: "Example explained" },
  edge: { uk: "Крайні випадки", en: "Edge cases" },
} as const;

type Section = keyof typeof SECTIONS;
const ORDER = Object.keys(SECTIONS) as Section[];

/** Required sections by task kind: a program reads stdin; a function is called by a hidden program; firmware is observed. */
const REQUIRED: Record<"stdin" | "function" | "embedded", Section[]> = {
  stdin: ["what", "input", "output", "example"],
  function: ["what", "given", "input", "output", "example"],
  embedded: ["what", "given", "checked"],
};

export const structured = (markdown: string) => /^## /m.test(markdown);

/** Problems with a structured statement's sections, empty when it follows the template. */
export function sectionProblems(markdown: string, kind: keyof typeof REQUIRED, locale: "uk" | "en"): string[] {
  const names = [...markdown.matchAll(/^## (.+)$/gm)].map((m) => m[1]!.trim());
  const byName = new Map<string, Section>(ORDER.map((s) => [SECTIONS[s][locale], s]));
  const problems: string[] = [];
  const found: Section[] = [];
  for (const name of names) {
    const section = byName.get(name);
    if (!section) problems.push(`unknown section "${name}" (allowed: ${ORDER.map((s) => SECTIONS[s][locale]).join(", ")})`);
    else found.push(section);
  }
  for (const section of REQUIRED[kind]) if (!found.includes(section)) problems.push(`missing section "${SECTIONS[section][locale]}" (required for kind: ${kind})`);
  const sorted = [...found].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  if (found.join() !== sorted.join()) problems.push(`sections out of order: ${sorted.map((s) => SECTIONS[s][locale]).join(" → ")}`);
  return problems;
}
