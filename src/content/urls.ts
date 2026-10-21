import type { Locale } from "../i18n/config";

/** Page of a topic (lesson and its tasks): /uk/learn/basics/pointers/arrays. Pages come in G3-04. */
export const topicHref = (locale: Locale, topic: string) => `/${locale}/learn/${topic}`;
