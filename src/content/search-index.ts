/** Search index (G3-12): per language, one entry per topic with its title, summary and plain lesson text. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { withoutCode } from "./pairing.ts";

import type { SearchEntry } from "./search.ts";

/** MDX → plain text: no code blocks, JSX tags, link targets or markdown marks. */
export function plainText(mdx: string): string {
  return withoutCode(mdx)
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_#>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function writeSearchIndex(folder: string, lessons: { topic: string; locale: string; title: string; summary: string; content: string; fixture: boolean }[]) {
  mkdirSync(folder, { recursive: true });
  for (const locale of ["uk", "en"]) {
    const entries: SearchEntry[] = lessons
      .filter((l) => l.locale === locale)
      .map((l) => ({ topic: l.topic, title: l.title, summary: l.summary, text: plainText(l.content).slice(0, 4000), ...(l.fixture && { fixture: true }) }));
    writeFileSync(join(folder, `${locale}.json`), JSON.stringify(entries));
  }
}
