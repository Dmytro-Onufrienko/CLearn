import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionary";
import { courseTree } from "./course";
import { TopicItem } from "../progress/marks";

/** FR-NAV-1: levels → modules → topics (and the open topic's steps), in the sidebar of every page. */
export function CourseTree({ locale, t, empty }: { locale: Locale; t: Dictionary["path"]; empty: string }) {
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
                      <TopicItem topic={topic} t={t} />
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
