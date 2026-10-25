"use client";

/**
 * Recommended order with a warning (redesign §2, owner's choice): opening a topic before the previous one is done
 * shows what is missing, with "go back" and "continue anyway". Continuing is remembered for this browser session.
 */
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { TopicSummary } from "../content/course";
import type { Dictionary } from "../i18n/dictionary";
import { missingTasks, theoryDone, topicDone } from "./completion";
import { useProgress } from "./store";

const key = (topic: string) => `clearn:continue:${topic}`;
const dismissedNow = (topic: string) => {
  try {
    return sessionStorage.getItem(key(topic)) === "1";
  } catch {
    return false;
  }
};
const noop = () => () => {};

export function GateNotice({ topic, previous, t }: { topic: string; previous: Pick<TopicSummary, "id" | "title" | "href" | "tasks"> | undefined; t: Dictionary["gate"] }) {
  const progress = useProgress();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const [dismissed, setDismissed] = useState(false);
  // Before hydration the progress is empty: showing the warning then would flash it on every page.
  if (!hydrated || !previous || topicDone(progress, previous) || dismissed || dismissedNow(topic)) return null;

  const tasks = missingTasks(progress, previous);
  const first = !theoryDone(progress, previous) ? previous.href : tasks[0]?.href ?? previous.href;
  function proceed() {
    try {
      sessionStorage.setItem(key(topic), "1");
    } catch {
      // Without storage the choice lasts for this page.
    }
    setDismissed(true);
  }

  return (
    <aside role="note" aria-labelledby="gate-title" className="mb-8 rounded border border-verdict-wa bg-surface px-4 py-3">
      <p id="gate-title" className="font-semibold">
        {t.title.replace("{topic}", previous.title)}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {!theoryDone(progress, previous) && <li>{t.theory}</li>}
        {tasks.map((task) => (
          <li key={task.id}>
            {t.task}{" "}
            <Link href={task.href} className="text-accent underline">
              {task.title}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href={first} className="rounded border border-accent px-3 py-1 text-sm font-semibold">
          {t.back}
        </Link>
        <button type="button" onClick={proceed} className="rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
          {t.continue}
        </button>
      </div>
    </aside>
  );
}
