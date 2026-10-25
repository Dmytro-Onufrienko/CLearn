"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { TopicSummary } from "../content/course";
import type { Dictionary } from "../i18n/dictionary";
import { theoryDone, topicDone } from "./completion";
import { setLastPage, useProgress } from "./store";

const Done = ({ done, label }: { done: boolean; label: string }) =>
  done ? (
    <span className="text-verdict-ac" role="img" aria-label={label}>
      ✓
    </span>
  ) : (
    <span className="text-text-muted" aria-hidden="true">
      ○
    </span>
  );

/**
 * A topic in the course tree with its steps (redesign §2): theory with "check yourself", then every task. The steps
 * are shown for the topic being viewed; elsewhere only the topic line with its mark and solved/required count.
 */
export function TopicItem({ topic, t }: { topic: TopicSummary; t: Dictionary["path"] }) {
  const progress = useProgress();
  const path = usePathname();
  const open = path === topic.href || path.startsWith(`${topic.href}/`);
  const required = topic.tasks.filter((x) => !x.optional);
  const solved = required.filter((x) => progress.solved[x.id]).length;
  const prefix = topic.kind === "test" ? `${t.test}: ` : topic.kind === "exam" ? `${t.exam}: ` : "";
  return (
    <>
      <span className="flex items-baseline gap-1.5">
        <Done done={topicDone(progress, topic)} label={t.done} />
        <Link href={topic.href} aria-current={path === topic.href ? "page" : undefined} className="hover:text-accent aria-[current=page]:text-accent">
          {prefix}
          {topic.title}
        </Link>
        {required.length > 0 && <span className="text-xs text-text-muted">{`${solved}/${required.length}`}</span>}
      </span>
      {open && (
        <ol className="mt-1 space-y-1 pl-5 text-[0.8125rem]">
          <li className="flex items-baseline gap-1.5">
            <Done done={theoryDone(progress, topic)} label={t.done} />
            <Link href={topic.href} className="hover:text-accent">
              {topic.kind === "lesson" ? (topic.quiz ? t.theoryQuiz : t.theory) : t.questions}
            </Link>
          </li>
          {topic.tasks.map((task) => (
            <li key={task.id} className="flex items-baseline gap-1.5">
              <Done done={progress.solved[task.id] === true} label={t.done} />
              <Link href={task.href} aria-current={path === task.href ? "page" : undefined} className="hover:text-accent aria-[current=page]:text-accent">
                {task.title}
                {task.optional && <span className="text-text-muted"> · {t.optional}</span>}
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

/** Remembers this page for "continue where I left off" (FR-NAV-6). */
export function TrackPage({ path }: { path: string }) {
  useEffect(() => {
    setLastPage(path);
  }, [path]);
  return null;
}
