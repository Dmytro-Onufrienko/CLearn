"use client";

import { useEffect } from "react";
import { setLastPage, useProgress } from "./store";

/** FR-NAV-2: read mark and solved/total tasks next to a topic in the course tree. */
export function TopicMark({ topic, tasks, tasksLabel }: { topic: string; tasks: string[]; tasksLabel: string }) {
  const progress = useProgress();
  const solved = tasks.filter((t) => progress.solved[t]).length;
  return (
    <>
      {progress.read[topic] && <span className="ml-1 text-verdict-ac" aria-label="✓">✓</span>}
      {tasks.length > 0 && (
        <span className={`ml-1 text-xs ${solved === tasks.length ? "text-verdict-ac" : "text-text-muted"}`}>
          · {tasksLabel.replace("{n}", `${solved}/${tasks.length}`)}
        </span>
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
