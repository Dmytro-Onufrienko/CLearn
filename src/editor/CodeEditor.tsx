"use client";

/**
 * Monaco editor (G3-05), served from /rt/monaco/<version>/ (copied from the pinned package, cached forever; no CDN).
 * Import this module lazily: Monaco itself (several MB) is fetched only when an editor is shown.
 */
import Editor, { loader, type Monaco } from "@monaco-editor/react";
import { useSyncExternalStore } from "react";
import { runtimeAssetUrl } from "@/src/runtime/assets";
import type { Dictionary } from "@/src/i18n/dictionary";

loader.config({ paths: { vs: `${runtimeAssetUrl("monaco")}vs` } });

/** Editor backgrounds = the --surface token of each theme (app/globals.css). */
function defineThemes(monaco: Monaco) {
  monaco.editor.defineTheme("clearn-dark", { base: "vs-dark", inherit: true, rules: [], colors: { "editor.background": "#17202a" } });
  monaco.editor.defineTheme("clearn-light", { base: "vs", inherit: true, rules: [], colors: { "editor.background": "#ffffff" } });
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Follows the page theme (data-theme on <html>, set by src/theme). */
function useTheme(): "clearn-dark" | "clearn-light" {
  return useSyncExternalStore(subscribeTheme, () => (document.documentElement.dataset.theme === "light" ? "clearn-light" : "clearn-dark"), () => "clearn-dark");
}

type Props = { value: string; onChange: (value: string) => void; starter: string; language: "c" | "cpp"; t: Dictionary["editor"] };

export default function CodeEditor({ value, onChange, starter, language, t }: Props) {
  const theme = useTheme();
  return (
    <div className="rounded border border-border-control">
      <Editor
        height="20rem"
        language={language}
        value={value}
        theme={theme}
        loading={<p className="p-3 text-sm text-text-muted">{t.loading}</p>}
        beforeMount={defineThemes}
        onChange={(v) => onChange(v ?? "")}
        options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: "var(--font-mono)", fontLigatures: false, scrollBeyondLastLine: false, tabSize: 4, ariaLabel: t.label }}
      />
      <div className="flex justify-end border-t border-border px-2 py-1">
        <button type="button" className="text-sm text-text-muted underline hover:text-text" onClick={() => value !== starter && window.confirm(t.resetConfirm) && onChange(starter)}>
          {t.reset}
        </button>
      </div>
    </div>
  );
}
