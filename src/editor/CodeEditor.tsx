"use client";

/**
 * Monaco editor (G3-05), served from /rt/monaco/<version>/ (copied from the pinned package, cached forever; no CDN).
 * Import this module lazily: Monaco itself (several MB) is fetched only when an editor is shown.
 */
import Editor, { loader, type Monaco } from "@monaco-editor/react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type * as monacoTypes from "monaco-editor";
import type { Locale } from "@/src/i18n/config";
import type { Dictionary } from "@/src/i18n/dictionary";
import { runtimeAssetUrl } from "@/src/runtime/assets";
import { pageRuntime } from "@/src/runtime/page-runtimes";
import type { Diagnostic } from "@/src/runtime/types";
import { readSetting, subscribeAppearance } from "@/src/theme/theme";
import { registerLanguages, showDiagnostics } from "./language";

loader.config({ paths: { vs: `${runtimeAssetUrl("monaco")}vs` } });

/**
 * Editor backgrounds = the --surface token of each theme (app/globals.css). Comments get their own colour: Monaco's
 * defaults are below WCAG AA on these backgrounds (4.2:1 dark, 3.9:1 light); these give 5.9:1, 5.1:1 and 6.8:1 (evening).
 */
function defineThemes(monaco: Monaco) {
  monaco.editor.defineTheme("clearn-dark", { base: "vs-dark", inherit: true, rules: [{ token: "comment", foreground: "7ca668" }], colors: { "editor.background": "#17202a" } });
  monaco.editor.defineTheme("clearn-light", { base: "vs", inherit: true, rules: [{ token: "comment", foreground: "2e7d32" }], colors: { "editor.background": "#ffffff" } });
  monaco.editor.defineTheme("clearn-evening", { base: "vs-dark", inherit: true, rules: [{ token: "comment", foreground: "8fb07a" }], colors: { "editor.background": "#231e19", "editor.foreground": "#eadfcd" } });
}

const EDITOR_FONT_SIZE = { s: 14, m: 16, l: 18 } as const;

/** Follows the Appearance menu (data-* on <html>, set by src/theme): the editor theme and font size. */
function useAppearance(): { theme: string; fontSize: number } {
  const theme = useSyncExternalStore(subscribeAppearance, () => `clearn-${readSetting("theme")}`, () => "clearn-dark");
  const size = useSyncExternalStore(subscribeAppearance, () => readSetting("size"), () => "m" as const);
  return { theme, fontSize: EDITOR_FONT_SIZE[size] };
}

type Props = {
  value: string;
  onChange: (value: string) => void;
  starter: string;
  language: "c" | "cpp";
  std: string;
  /** The file name the compiler sees (diagnostics of this file become markers). */
  file: string;
  diagnostics: Diagnostic[];
  locale: Locale;
  t: Dictionary["editor"];
  /** Task files shown for reading only (no reset button). */
  readOnly?: boolean;
};

// Standard of each editor's model, for clang's completion of that model.
const settings = new Map<string, { std: string; file: string; language: "c" | "cpp" }>();

function setup(monaco: Monaco, locale: Locale) {
  defineThemes(monaco);
  registerLanguages(monaco, locale, async (model, line, column) => {
    const own = settings.get(model.uri.toString());
    if (!own) return [];
    const runtime = await pageRuntime("wasm");
    return runtime.complete({ files: [{ path: own.file, content: model.getValue() }], language: own.language, std: own.std, optimization: "O1", file: own.file, line, column });
  });
}

export default function CodeEditor({ value, onChange, starter, language, std, file, diagnostics, locale, t, readOnly = false }: Props) {
  const { theme, fontSize } = useAppearance();
  const mounted = useRef<{ monaco: Monaco; editor: monacoTypes.editor.IStandaloneCodeEditor } | null>(null);
  const current = useRef({ std, file, language });
  useEffect(() => {
    Object.assign(current.current, { std, file, language }); // the same object is in `settings`: kept current
  });
  useEffect(() => {
    // Semantic completion needs the compiler: start loading it as soon as the editor is open.
    void pageRuntime("wasm").then((runtime) => runtime.load()).catch(() => {});
  }, []);
  useEffect(() => {
    if (mounted.current) showDiagnostics(mounted.current.monaco, mounted.current.editor, file, diagnostics);
  }, [diagnostics, file]);
  return (
    <div className="rounded border border-border-control">
      <Editor
        height="max(28rem, 70vh)"
        path={file}
        language={language}
        value={value}
        theme={theme}
        loading={<p className="p-3 text-sm text-text-muted">{t.loading}</p>}
        beforeMount={(monaco) => setup(monaco, locale)}
        onMount={(editor, monaco) => {
          mounted.current = { monaco, editor };
          // Each file is its own model (path); completion needs the standard and the name of the shown one.
          const remember = () => {
            const model = editor.getModel();
            if (model) settings.set(model.uri.toString(), current.current);
          };
          remember();
          editor.onDidChangeModel(remember);
          showDiagnostics(monaco, editor, file, diagnostics);
        }}
        onChange={(v) => onChange(v ?? "")}
        options={{ readOnly, minimap: { enabled: false }, fontSize, fontFamily: "var(--font-mono)", fontLigatures: false, scrollBeyondLastLine: false, tabSize: 4, ariaLabel: t.label }}
      />
      <div className={`flex justify-end border-t border-border px-2 py-1 ${readOnly ? "hidden" : ""}`}>
        <button type="button" className="text-sm text-text-muted underline hover:text-text" onClick={() => value !== starter && window.confirm(t.resetConfirm) && onChange(starter)}>
          {t.reset}
        </button>
      </div>
    </div>
  );
}
