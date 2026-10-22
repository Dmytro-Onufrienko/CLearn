/** Human explanations of compiler messages (FR-HNT-2): content/errors/*.yaml, matched by pattern and warning flag. */
import { allErrorExplanations } from "content-collections";
import type { Locale } from "../i18n/config";
import type { Diagnostic } from "../runtime/types";

type Entry = (typeof allErrorExplanations)[number]["entries"][number];
const entries: { entry: Entry; pattern: RegExp }[] = allErrorExplanations.flatMap((file) => file.entries.map((entry) => ({ entry, pattern: new RegExp(entry.pattern) })));

/** The first explanation whose pattern matches the message (and whose flag, if any, matches the diagnostic's). */
export function explain(diagnostic: Diagnostic, locale: Locale): { id: string; title: string; text: string } | null {
  const found = entries.find(({ entry, pattern }) => pattern.test(diagnostic.message) && (!entry.flag || entry.flag === diagnostic.flag));
  return found ? { id: found.entry.id, title: found.entry.title[locale], text: found.entry.explanation[locale] } : null;
}
