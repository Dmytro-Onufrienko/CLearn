/** A task as its page needs it (server side): content-collections data joined with the texts in one language. */
import { allHints, allSolutionNotes, allStatements, allTasks } from "content-collections";
import type { Locale } from "../i18n/config";
import { lessonOf } from "./course";

export function taskOf(id: string, locale: Locale) {
  const task = allTasks.find((t) => t.id === id);
  const lesson = task && lessonOf(task.topic, locale);
  if (!task || !lesson) return undefined; // unknown, or in a level hidden from this build (fixtures)
  const text = <T extends { task: string; locale: string }>(all: T[]) => all.find((d) => d.task === id && d.locale === locale)!;
  return { task, lesson, statement: text(allStatements), hints: text(allHints).hints, note: text(allSolutionNotes) };
}

/** Tasks of a topic in order (the topic page lists them). */
export const tasksOf = (topic: string) => allTasks.filter((t) => t.topic === topic).sort((a, b) => a.order - b.order);

export type TaskData = NonNullable<ReturnType<typeof taskOf>>["task"];

/**
 * What the browser needs to judge a task: everything but the deliberately wrong solutions (checked only by
 * scripts/verify-content.ts) and build metadata. The task page passes this to its client components.
 */
export type ClientTask = Omit<TaskData, "wrong" | "_meta">;

export function clientTask(task: TaskData): ClientTask {
  const copy: Partial<TaskData> = { ...task };
  delete copy.wrong;
  delete copy._meta;
  return copy as ClientTask;
}
