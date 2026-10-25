/**
 * The course as the pages see it: levels → modules → topics in curriculum order, in one language.
 * Fixture content (level.yaml `fixture: true`) appears only in builds with NEXT_PUBLIC_CLEARN_SMOKE=1.
 */
import { allLessons, allLevels, allModules, allQuizzes, allStatements, allTasks } from "content-collections";
import type { Locale } from "../i18n/config";
import { taskHref, topicHref } from "./urls";

const showFixtures = process.env.NEXT_PUBLIC_CLEARN_SMOKE === "1";
const levels = allLevels.filter((l) => showFixtures || !l.fixture).sort((a, b) => a.order - b.order);

export type TaskSummary = { id: string; title: string; href: string; optional: boolean };
/** A topic is a lesson, a module test or a level exam: its theory (with "check yourself") and its tasks. */
export type TopicSummary = { id: string; title: string; kind: "lesson" | "test" | "exam"; href: string; quiz: boolean; tasks: TaskSummary[] };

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
          .map(
            (l): TopicSummary => ({
              id: l.topic,
              title: l.title,
              kind: l.kind,
              href: topicHref(locale, l.topic),
              quiz: allQuizzes.some((q) => q.topic === l.topic),
              tasks: allTasks
                .filter((t) => t.topic === l.topic)
                .sort((a, b) => a.order - b.order)
                .map((t) => ({ id: t.id, title: allStatements.find((s) => s.task === t.id && s.locale === locale)?.title ?? t.slug, href: taskHref(locale, t.id), optional: t.optional })),
            }),
          ),
      })),
  }));
}

/** All topics in curriculum order (prev/next, static params). */
export function topicOrder(locale: Locale): TopicSummary[] {
  return courseTree(locale).flatMap((level) => level.modules.flatMap((m) => m.topics));
}

/** One step of the course path: a topic's theory or one of its tasks. */
export type Step = { href: string; title: string; topic: TopicSummary; task?: TaskSummary };

/** Every step in learning order: each topic's theory, then its tasks (redesign §2: "next" goes through the tasks). */
export function courseSteps(locale: Locale): Step[] {
  return topicOrder(locale).flatMap((topic) => [{ href: topic.href, title: topic.title, topic }, ...topic.tasks.map((task) => ({ href: task.href, title: task.title, topic, task }))]);
}

/** The steps before and after the page at `href`, and the topic that comes before this page's topic. */
export function neighbours(locale: Locale, href: string) {
  const steps = courseSteps(locale);
  const i = steps.findIndex((s) => s.href === href);
  const topics = topicOrder(locale);
  const t = topics.findIndex((x) => x.id === steps[i]?.topic.id);
  return { previous: steps[i - 1], next: steps[i + 1], previousTopic: topics[t - 1], topic: steps[i]?.topic };
}

export function lessonOf(topic: string, locale: Locale) {
  return allLessons.find((l) => l.topic === topic && l.locale === locale && levels.some((v) => v.slug === l.level));
}
