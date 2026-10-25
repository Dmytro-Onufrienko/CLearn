import type { Locale } from "../i18n/config";

/** Page of a topic (lesson and its tasks): /uk/learn/basics/pointers/arrays. Pages come in G3-04. */
export const topicHref = (locale: Locale, topic: string) => `/${locale}/learn/${topic}`;

/** Page of a task: the topic's page + /tasks/<slug>. */
export const taskHref = (locale: Locale, task: string) => `/${locale}/learn/${task.split("/").slice(0, 3).join("/")}/tasks/${task.split("/")[3]}`;
