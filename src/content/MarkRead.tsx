"use client";

import { setRead, useProgress } from "../progress/store";

/** FR-LES-5: explicit "mark as read". */
export function MarkRead({ topic, labels }: { topic: string; labels: { markRead: string; read: string } }) {
  const read = useProgress().read[topic] === true;
  return (
    <button type="button" aria-pressed={read} onClick={() => setRead(topic, !read)} className={`rounded border px-3 py-1 text-sm ${read ? "border-verdict-ac text-verdict-ac" : "border-border-control hover:bg-surface-raised"}`}>
      {read ? `✓ ${labels.read}` : labels.markRead}
    </button>
  );
}
