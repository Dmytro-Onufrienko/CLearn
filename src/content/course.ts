/**
 * The course as the pages see it: levels → modules → topics in curriculum order, in one language.
 * Fixture content (level.yaml `fixture: true`) appears only in builds with NEXT_PUBLIC_CLEARN_SMOKE=1.
 */
import { allLessons, allLevels, allModules, allTasks } from "content-collections";
import type { Locale } from "../i18n/config";

const showFixtures = process.env.NEXT_PUBLIC_CLEARN_SMOKE === "1";
const levels = allLevels.filter((l) => showFixtures || !l.fixture).sort((a, b) => a.order - b.order);

export type TopicSummary = { id: string; title: string; tasks: string[] };

export function courseTree(locale: Locale) {
  return levels.map((level) => ({
    slug: level.slug,
    title: level.title[locale],
    modules: allModules
      .filter((m) => m.level === level.slug)
      .sort((a, b) => a.order - b.order)
      .map((module) => ({
        id: module.id,
        title: module.title[locale],
        topics: allLessons
          .filter((l) => l.module === module.id && l.locale === locale)
          .sort((a, b) => a.order - b.order)
          .map((l): TopicSummary => ({ id: l.topic, title: l.title, tasks: allTasks.filter((t) => t.topic === l.topic).map((t) => t.id) })),
      })),
  }));
}

/** All topics in curriculum order (prev/next, static params). */
export function topicOrder(locale: Locale): TopicSummary[] {
  return courseTree(locale).flatMap((level) => level.modules.flatMap((m) => m.topics));
}

export function lessonOf(topic: string, locale: Locale) {
  return allLessons.find((l) => l.topic === topic && l.locale === locale && levels.some((v) => v.slug === l.level));
}
