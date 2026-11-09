"use client";

import { useEffect, useState } from "react";
import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionary";
import type { courseTree } from "./course";
import { TopicItem } from "../progress/marks";

type Tree = ReturnType<typeof courseTree>;

// One download per language per visit; client-side navigation keeps the sidebar mounted, so this is rarely reused.
const trees = new Map<Locale, Promise<Tree>>();

function loadTree(locale: Locale): Promise<Tree> {
  let tree = trees.get(locale);
  if (!tree) {
    tree = fetch(`/api/course/${locale}`).then((r) => (r.ok ? (r.json() as Promise<Tree>) : Promise.reject(new Error(`HTTP ${r.status}`))));
    tree.catch(() => trees.delete(locale)); // tried again on the next mount
    trees.set(locale, tree);
  }
  return tree;
}

/**
 * FR-NAV-1: levels → modules → topics (and the open topic's steps), in the sidebar of every page. The outline comes
 * from /api/course/<lang> (a static file) instead of the layout, so it is not repeated in every page's payload.
 */
export function CourseTree({ locale, t, empty }: { locale: Locale; t: Dictionary["path"]; empty: string }) {
  const [tree, setTree] = useState<{ locale: Locale; levels: Tree } | null>(null);
  useEffect(() => {
    let live = true;
    loadTree(locale).then(
      (levels) => live && setTree({ locale, levels }),
      () => live && setTree({ locale, levels: [] }),
    );
    return () => {
      live = false;
    };
  }, [locale]);

  if (!tree || tree.locale !== locale) return <p className="mt-3 text-sm text-text-muted" aria-busy="true">…</p>;
  if (tree.levels.length === 0) return <p className="mt-3 text-sm text-text-muted">{empty}</p>;
  return (
    <ol className="mt-3 space-y-4 text-sm">
      {tree.levels.map((level) => (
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
