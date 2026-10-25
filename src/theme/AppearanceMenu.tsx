"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dictionary } from "@/src/i18n/dictionary";
import { APPEARANCE, applySetting, readSetting, subscribeAppearance, type Appearance, type Setting } from "./theme";

const read = () => JSON.stringify(Object.fromEntries((Object.keys(APPEARANCE) as Setting[]).map((s) => [s, readSetting(s)])));
const defaults = JSON.stringify(Object.fromEntries((Object.keys(APPEARANCE) as Setting[]).map((s) => [s, APPEARANCE[s].fallback])));

/** "Appearance" button in the header: theme, font, text size and spacing, each a group of radio buttons. */
export function AppearanceMenu({ t }: { t: Dictionary["appearance"] }) {
  // A string snapshot: useSyncExternalStore needs a stable value between changes.
  const current = JSON.parse(useSyncExternalStore(subscribeAppearance, read, () => defaults)) as Appearance;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    // On the whole document: Safari does not focus a clicked label, so the key may not reach the panel itself.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const groups: { setting: Setting; label: string; options: [string, string][] }[] = [
    { setting: "theme", label: t.theme, options: [["dark", t.dark], ["light", t.light], ["evening", t.evening]] },
    { setting: "font", label: t.font, options: [["standard", t.fontStandard], ["readable", t.fontReadable]] },
    { setting: "size", label: t.size, options: [["s", t.sizeS], ["m", t.sizeM], ["l", t.sizeL]] },
    { setting: "spacing", label: t.spacing, options: [["normal", t.spacingNormal], ["wide", t.spacingWide]] },
  ];

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="appearance-panel"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-sm px-2 py-1 text-sm text-text-muted hover:bg-surface-raised hover:text-text"
      >
        <span aria-hidden="true" className="font-semibold">
          Aa
        </span>
        {t.button}
      </button>
      {open && (
        <div
          id="appearance-panel"
          role="group"
          aria-label={t.button}
          className="absolute right-0 top-full z-30 mt-2 w-72 space-y-4 rounded border border-border bg-surface p-4 shadow-lg"
        >
          {groups.map(({ setting, label, options }) => (
            <fieldset key={setting}>
              <legend className="text-sm font-semibold">{label}</legend>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {options.map(([value, name]) => (
                  <label key={value} className="cursor-pointer rounded border border-border-control px-2.5 py-1 text-sm has-[:checked]:border-accent has-[:checked]:bg-surface-raised has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                    <input
                      type="radio"
                      name={`appearance-${setting}`}
                      value={value}
                      checked={current[setting] === value}
                      onChange={() => applySetting(setting, value as never)}
                      className="sr-only"
                    />
                    {name}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <p className="text-xs text-text-muted">{t.note}</p>
        </div>
      )}
    </div>
  );
}
