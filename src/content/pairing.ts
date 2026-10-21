/**
 * Cross-document checks (G3-02): the two languages of a text carry the same code (FR-I18N-2), and lessons build
 * only on topics that come earlier in the course (plan §3.4). Used by the transforms in content-collections.ts,
 * which report a problem on the file it belongs to.
 */
import { ORDERED_NAME } from "./schemas.ts";

/** The text with fenced code blocks removed (to look for components in prose, not in code). */
export function withoutCode(markdown: string): string {
  const prose: string[] = [];
  const lines = markdown.split("\n");
  let fence: string | null = null;
  for (const line of lines) {
    const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence === null && marker && !(marker[0] === "`" && line.slice(line.indexOf(marker) + marker.length).includes("`"))) fence = marker;
    else if (fence !== null && marker && marker[0] === fence[0] && marker.length >= fence.length && line.trim() === marker) fence = null;
    else if (fence === null) prose.push(line);
  }
  return prose.join("\n");
}

/**
 * Fenced code blocks with their info string ("c run std=c11 expect=…"), in document order. As in CommonMark, a fence
 * may be indented (inside a list item or an MDX component; the indentation is removed from the code), closes with
 * a fence of the same character at least as long, and an unclosed fence runs to the end of the text.
 */
export function codeBlocks(markdown: string): string[] {
  const blocks: string[] = [];
  const lines = markdown.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const open = /^([ \t]*)(`{3,}|~{3,})(.*)$/.exec(lines[i]!);
    if (!open || (open[2]![0] === "`" && open[3]!.includes("`"))) continue; // ``` with a backtick after it is inline code
    const [, indent, fence, info] = open as unknown as [string, string, string, string];
    const body: string[] = [];
    for (i++; i < lines.length; i++) {
      const close = /^[ \t]*(`{3,}|~{3,})[ \t]*$/.exec(lines[i]!);
      if (close && close[1]![0] === fence[0] && close[1]!.length >= fence.length) break;
      const line = lines[i]!;
      body.push(line.startsWith(indent) ? line.slice(indent.length) : line.trimStart());
    }
    blocks.push(`${info.trim()}\n${body.map((line) => `${line}\n`).join("")}`);
  }
  return blocks;
}

/**
 * Why the code of two language versions differs, or null when it is the same. Texts made of sections (hints) are
 * compared section by section, so code cannot move between them.
 */
export function codeDifference(uk: string | string[], en: string | string[], section = "hint"): string | null {
  if (Array.isArray(uk) && Array.isArray(en)) {
    for (const [i, text] of uk.entries()) {
      const difference = codeDifference(text, en[i] ?? "");
      if (difference) return `${section} ${i + 1}: ${difference}`;
    }
    return null;
  }
  const [a, b] = [codeBlocks(String(uk)), codeBlocks(String(en))];
  if (a.length !== b.length) return `${a.length} code block(s) in the uk version, ${b.length} in the en version`;
  const index = a.findIndex((block, i) => block !== b[i]);
  return index === -1 ? null : `code block ${index + 1} differs between the uk and en versions`;
}

/**
 * Position of a topic in the course, from its folder ("01-basics/02-pointers/03-arrays"), comparable as a string,
 * and its id ("basics/pointers/arrays").
 */
export function topicOf(directory: string): { id: string; position: string } {
  const parts = directory.split("/").slice(0, 3).map((name) => ORDERED_NAME.exec(name));
  return { id: parts.map((m) => m?.[2]).join("/"), position: parts.map((m) => m?.[1]).join("/") };
}

/** Problems with a lesson's prerequisites, given every topic of the course (id → position). */
export function prerequisiteProblems(own: { id: string; position: string }, prerequisites: string[], topics: Map<string, string>): string[] {
  const problems: string[] = [];
  for (const id of prerequisites) {
    const position = topics.get(id);
    if (id === own.id) problems.push(`prerequisite ${id} is the topic itself`);
    else if (position === undefined) problems.push(`prerequisite ${id} is not a topic of the course`);
    else if (position > own.position) problems.push(`prerequisite ${id} comes later in the course; a lesson can build only on earlier topics`);
  }
  if (new Set(prerequisites).size !== prerequisites.length) problems.push("a prerequisite is listed twice");
  return problems;
}
