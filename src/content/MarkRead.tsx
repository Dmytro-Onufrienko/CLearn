"use client";

import { useSyncExternalStore } from "react";

const key = (topic: string) => `clearn:read:${topic}`;
const CHANGE = "clearn:read-change";

function isRead(topic: string): boolean {
  try {
    return localStorage.getItem(key(topic)) === "1";
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

/** FR-LES-5: explicit "mark as read" (this browser only until the progress sync of Gate 4). */
export function MarkRead({ topic, labels }: { topic: string; labels: { markRead: string; read: string } }) {
  const read = useSyncExternalStore(subscribe, () => isRead(topic), () => false);
  function toggle() {
    try {
      if (read) localStorage.removeItem(key(topic));
      else localStorage.setItem(key(topic), "1");
    } catch {}
    window.dispatchEvent(new Event(CHANGE));
  }
  return (
    <button type="button" aria-pressed={read} onClick={toggle} className={`rounded border px-3 py-1 text-sm ${read ? "border-verdict-ac text-verdict-ac" : "border-border-control hover:bg-surface-raised"}`}>
      {read ? `✓ ${labels.read}` : labels.markRead}
    </button>
  );
}
