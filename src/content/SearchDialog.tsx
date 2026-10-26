"use client";

/** FR-NAV-4: search across topic titles and lesson text in the current language (Ctrl/⌘ K or "/"). */
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionary";
import { search, type SearchEntry } from "./search";
import { topicHref } from "./urls";

export function SearchDialog({ locale, t }: { locale: Locale; t: Dictionary["search"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const results = entries ? search(entries, query) : [];

  function open() {
    dialog.current?.showModal();
    // The index is fetched once, on first use (it is a static file per language).
    if (!entries) void fetch(`/search/${locale}.json`).then((r) => r.json()).then(setEntries, () => setEntries([]));
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Also bails inside the Monaco code editor (src/editor/CodeEditor.tsx): its focused element isn't
      // reliably a plain input/textarea/contentEditable, so "/" could otherwise steal focus mid-keystroke
      // while typing a "//" comment.
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || !!e.target.closest(".monaco-editor"));
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function go(topic: string) {
    dialog.current?.close();
    router.push(topicHref(locale, topic));
  }

  return (
    <>
      <button type="button" onClick={open} className="rounded border border-border-control px-3 py-1 text-sm text-text-muted hover:text-text">
        {t.open} <kbd className="ml-2 font-mono text-xs">Ctrl K</kbd>
      </button>
      <dialog ref={dialog} aria-label={t.label} className="m-auto mt-24 w-[36rem] rounded-lg border border-border bg-surface p-0 text-text backdrop:bg-black/50" onClose={() => setQuery("")}>
        <input
          autoFocus
          type="search"
          value={query}
          placeholder={t.placeholder}
          aria-label={t.label}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-activedescendant={results[selected] ? `search-${selected}` : undefined}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setSelected((s) => (e.key === "ArrowDown" ? Math.min(s + 1, results.length - 1) : Math.max(s - 1, 0)));
            }
            if (e.key === "Enter" && results[selected]) go(results[selected].topic);
          }}
          className="w-full border-b border-border bg-transparent px-4 py-3 outline-none"
        />
        <ul id="search-results" role="listbox" aria-label={t.label} className="max-h-96 overflow-y-auto p-2">
          {entries === null && query && <li className="px-2 py-1 text-sm text-text-muted">{t.loading}</li>}
          {entries !== null && query && results.length === 0 && <li className="px-2 py-1 text-sm text-text-muted">{t.nothing}</li>}
          {results.map((r, i) => (
            <li key={r.topic} id={`search-${i}`} role="option" aria-selected={i === selected} onMouseEnter={() => setSelected(i)} onClick={() => go(r.topic)} className={`cursor-pointer rounded px-2 py-2 ${i === selected ? "bg-surface-raised" : ""}`}>
              <p className="font-semibold">{r.title}</p>
              <p className="text-sm text-text-muted">{r.snippet}</p>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
