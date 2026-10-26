"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/src/i18n/dictionary";
import { readNavCollapsed, setNavCollapsed, subscribeNav } from "./nav";

/** Header button that collapses/expands the course sidebar (FR-NAV-1); state lives in src/content/nav.ts. */
export function SidebarToggle({ t }: { t: Dictionary["shell"] }) {
  const collapsed = useSyncExternalStore(subscribeNav, readNavCollapsed, () => false);
  return (
    <button
      type="button"
      aria-expanded={!collapsed}
      aria-controls="course-nav"
      onClick={() => setNavCollapsed(!collapsed)}
      className="flex items-center gap-1.5 rounded-sm px-2 py-1 text-sm text-text-muted hover:bg-surface-raised hover:text-text"
    >
      <span aria-hidden="true">{collapsed ? "»" : "«"}</span>
      {collapsed ? t.showCourse : t.hideCourse}
    </button>
  );
}
