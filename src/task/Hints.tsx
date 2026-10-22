"use client";

import { useSyncExternalStore, type ReactNode } from "react";

// How many hints are open, per task, in this browser (FR-HNT-1; synced in Gate 4).
const key = (id: string) => `clearn:hints:${id}`;
const CHANGE = "clearn:hints-change";
const subscribe = (onChange: () => void) => (window.addEventListener(CHANGE, onChange), () => window.removeEventListener(CHANGE, onChange));
function opened(id: string): number {
  try {
    return Number(localStorage.getItem(key(id)) ?? 0);
  } catch {
    return 0;
  }
}

/** Three hints, revealed one at a time on request (direction → key idea → near-solution). */
export function Hints({ id, hints, labels }: { id: string; hints: { title: string; body: ReactNode }[]; labels: { hints: string; showHint: string } }) {
  const open = useSyncExternalStore(subscribe, () => opened(id), () => 0);
  function reveal() {
    try {
      localStorage.setItem(key(id), String(open + 1));
    } catch {}
    window.dispatchEvent(new Event(CHANGE));
  }
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">{labels.hints}</h2>
      {hints.slice(0, open).map((hint, i) => (
        <div key={i} className="mt-3 rounded border border-border bg-surface px-4 py-3">
          <p className="font-semibold">
            {i + 1}. {hint.title}
          </p>
          <div className="mt-1">{hint.body}</div>
        </div>
      ))}
      {open < hints.length && (
        <button type="button" onClick={reveal} className="mt-3 rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
          {labels.showHint.replace("{n}", String(open + 1))}
        </button>
      )}
    </section>
  );
}
