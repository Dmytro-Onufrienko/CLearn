"use client";

import type { ReactNode } from "react";
import { useProgress } from "../progress/store";

/** FR-HNT-3: the reference solution and the note on why it is ideal, after the first accepted submit. */
export function Solution({ id, children, labels }: { id: string; children: ReactNode; labels: { solution: string; solutionLocked: string } }) {
  const solved = useProgress().solved[id] === true;
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">{labels.solution}</h2>
      {solved ? <div className="mt-3">{children}</div> : <p className="mt-2 text-sm text-text-muted">{labels.solutionLocked}</p>}
    </section>
  );
}
