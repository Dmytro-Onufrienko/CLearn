/** Search over the index written by search-index.ts (runs in the browser). */

export type SearchEntry = { topic: string; title: string; summary: string; text: string; fixture?: boolean };

/** Topics matching every word of the query (case-insensitive), title matches first; with a text snippet. */
export function search(entries: SearchEntry[], query: string, limit = 8) {
  const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const showFixtures = process.env.NEXT_PUBLIC_CLEARN_SMOKE === "1";
  return entries
    .filter((e) => showFixtures || !e.fixture)
    .map((e) => {
      const title = e.title.toLocaleLowerCase();
      const all = `${title} ${e.summary.toLocaleLowerCase()} ${e.text.toLocaleLowerCase()}`;
      if (!words.every((w) => all.includes(w))) return null;
      const score = words.filter((w) => title.includes(w)).length * 10 + words.filter((w) => e.summary.toLocaleLowerCase().includes(w)).length;
      const at = e.text.toLocaleLowerCase().indexOf(words[0]!);
      const snippet = at < 0 ? e.summary : `${at > 40 ? "…" : ""}${e.text.slice(Math.max(0, at - 40), at + 80)}…`;
      return { topic: e.topic, title: e.title, snippet, score };
    })
    .filter((r) => r !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
