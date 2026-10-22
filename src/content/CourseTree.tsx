import Link from "next/link";
import type { Locale } from "../i18n/config";
import { courseTree } from "./course";
import { topicHref } from "./urls";

/** FR-NAV-1: levels → modules → topics, in the sidebar of every page. */
export function CourseTree({ locale, tasksLabel, empty }: { locale: Locale; tasksLabel: string; empty: string }) {
  const tree = courseTree(locale);
  if (tree.length === 0) return <p className="mt-3 text-sm text-text-muted">{empty}</p>;
  return (
    <ol className="mt-3 space-y-4 text-sm">
      {tree.map((level) => (
        <li key={level.slug}>
          <p className="font-semibold">{level.title}</p>
          <ol className="mt-1 space-y-2">
            {level.modules.map((module) => (
              <li key={module.id}>
                <p className="text-text-muted">{module.title}</p>
                <ol className="mt-1 space-y-1 border-l border-border pl-3">
                  {module.topics.map((topic) => (
                    <li key={topic.id}>
                      <Link href={topicHref(locale, topic.id)} className="hover:text-accent">
                        {topic.title}
                      </Link>
                      {topic.tasks > 0 && <span className="ml-1 text-xs text-text-muted">· {tasksLabel.replace("{n}", String(topic.tasks))}</span>}
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
