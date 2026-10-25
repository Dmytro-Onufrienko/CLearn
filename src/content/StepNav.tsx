import Link from "next/link";
import type { Dictionary } from "../i18n/dictionary";
import type { Step } from "./course";

const label = (step: Step, t: Dictionary["path"]) => (step.task ? `${t.task}: ${step.title}` : step.topic.kind === "lesson" ? step.title : `${step.topic.kind === "test" ? t.test : t.exam}: ${step.title}`);

/** "Back" and "Next" along the course path: theory → its tasks → the next topic (redesign §2). */
export function StepNav({ previous, next, t }: { previous?: Step; next?: Step; t: Dictionary["path"] }) {
  return (
    <nav aria-label={t.label} className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
      {previous ? (
        <Link href={previous.href} rel="prev" className="text-sm text-text-muted hover:text-accent">
          ← {t.back}: {label(previous, t)}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} rel="next" className="rounded border border-accent px-4 py-2 text-right font-semibold hover:bg-surface-raised">
          {t.next}: {label(next, t)} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
