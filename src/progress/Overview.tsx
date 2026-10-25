"use client";

/** Home page: continue where I left off (FR-NAV-6), progress per level (FR-PRG-3), export/import (FR-PRG-4). */
import Link from "next/link";
import { useRef, useState } from "react";
import type { TopicSummary } from "../content/course";
import type { Dictionary } from "../i18n/dictionary";
import { topicDone } from "./completion";
import { exportProgress, importProgress, storageAvailable, useProgress } from "./store";

type Level = { slug: string; title: string; topics: Pick<TopicSummary, "id" | "tasks">[] };

export function Overview({ levels, t }: { levels: Level[]; t: Dictionary["progress"] }) {
  const progress = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  function download() {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `clearn-progress-${new Date().toISOString().slice(0, 10)}.json` });
    a.click();
    URL.revokeObjectURL(url);
  }

  async function upload(chosen: File | undefined) {
    if (!chosen) return;
    try {
      importProgress(await chosen.text());
      setMessage(t.imported);
    } catch {
      setMessage(t.importFailed);
    }
    if (file.current) file.current.value = "";
  }

  return (
    <section className="mt-10 space-y-6">
      {!storageAvailable() && <p className="rounded border border-verdict-wa px-3 py-2 text-sm">{t.noStorage}</p>}
      {progress.lastPage && (
        <Link href={progress.lastPage} className="inline-block rounded bg-accent px-4 py-2 font-semibold text-accent-text">
          {t.continue}
        </Link>
      )}
      <div>
        <h2 className="text-xl font-semibold">{t.title}</h2>
        <ul className="mt-3 space-y-3">
          {levels.map((level) => {
            const topics = level.topics.length;
            const read = level.topics.filter((x) => topicDone(progress, x)).length;
            const tasks = level.topics.flatMap((x) => x.tasks);
            const solved = tasks.filter((x) => progress.solved[x.id]).length;
            return (
              <li key={level.slug}>
                <p className="font-semibold">{level.title}</p>
                <p className="text-sm text-text-muted">{t.counts.replace("{read}", `${read}/${topics}`).replace("{solved}", `${solved}/${tasks.length}`)}</p>
                <div className="mt-1 h-1.5 rounded bg-surface-raised" aria-hidden>
                  <div className="h-1.5 rounded bg-accent" style={{ width: `${tasks.length + topics ? ((read + solved) / (tasks.length + topics)) * 100 : 0}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={download} className="rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
          {t.export}
        </button>
        <label className="cursor-pointer rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
          {t.import}
          <input ref={file} type="file" accept="application/json,.json" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
        </label>
        {message && <p className="text-sm text-text-muted" role="status">{message}</p>}
      </div>
      <p className="text-xs text-text-muted">{t.explain}</p>
    </section>
  );
}
