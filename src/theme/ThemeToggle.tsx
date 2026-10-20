"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, readTheme, subscribeTheme } from "./theme";

/** Names and shows the theme it switches to (action label + target icon). */
export function ThemeToggle({ labels }: { labels: { toLight: string; toDark: string } }) {
  // Server snapshot is the default dark theme; React re-renders after hydration if the saved one differs.
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark" as const);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={next === "light" ? labels.toLight : labels.toDark}
      title={next === "light" ? labels.toLight : labels.toDark}
      className="grid size-8 place-items-center rounded-sm text-text-muted hover:bg-surface-raised hover:text-text"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        {next === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
        )}
      </svg>
    </button>
  );
}
