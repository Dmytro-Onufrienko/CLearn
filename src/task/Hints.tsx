"use client";

import type { ReactNode } from "react";
import { revealHint, useProgress } from "../progress/store";

/** FR-HNT-1: three hints, revealed one at a time on request (direction → key idea → near-solution), remembered. */
export function Hints({ id, hints, labels }: { id: string; hints: { title: string; body: ReactNode }[]; labels: { hints: string; showHint: string } }) {
  const open = useProgress().hints[id] ?? 0;
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">{labels.hints}</h2>
      {hints.slice(0, open).map((hint, i) => (
        <div key={i} className="mt-3 rounded border border-border bg-surface px-4 py-3">
          <p className="font-semibold">
            {i + 1}. {hint.title}
          </p>
          <div className="lesson mt-1">{hint.body}</div>
        </div>
      ))}
      {open < hints.length && (
        <button type="button" onClick={() => revealHint(id)} className="mt-3 rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
          {labels.showHint.replace("{n}", String(open + 1))}
        </button>
      )}
    </section>
  );
}
