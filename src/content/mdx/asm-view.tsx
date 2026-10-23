"use client";

/** FR-ED-6: what the compiler makes of a code block for Cortex-M0 at each optimization level (level 5). */
import { useState } from "react";
import type { Dictionary } from "@/src/i18n/dictionary";
import { pageRuntime } from "@/src/runtime/page-runtimes";
import type { OptimizationLevel } from "@/src/runtime/types";

const LEVELS: OptimizationLevel[] = ["O0", "O1", "O2", "O3", "Os"];

export function AsmView({ code, lang, std, t }: { code: string; lang: string; std: string; t: Dictionary["lesson"] }) {
  const [level, setLevel] = useState<OptimizationLevel>("O0");
  const [text, setText] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function show(optimization: OptimizationLevel) {
    setBusy(true);
    try {
      const runtime = await pageRuntime("emulator");
      const file = `main.${lang === "cpp" ? "cpp" : "c"}`;
      const result = await runtime.assembly({ files: [{ path: file, content: code }], language: "c", std, optimization, file });
      setText(result.ok ? result.text : result.log);
    } catch (error) {
      setText(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2 text-sm">
        <label className="text-text-muted">
          {t.optimization}{" "}
          <select
            value={level}
            onChange={(e) => {
              const next = e.target.value as OptimizationLevel;
              setLevel(next);
              if (text !== null) void show(next);
            }}
            className="rounded border border-border-control bg-surface px-2 py-1 text-text"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                -{l}
              </option>
            ))}
          </select>
        </label>
        <button type="button" aria-disabled={busy} onClick={() => !busy && show(level)} className="rounded border border-border-control px-3 py-1 hover:bg-surface-raised aria-disabled:opacity-60">
          {t.showAssembly}
        </button>
      </div>
      {text !== null && (
        <figure className="mt-2">
          <figcaption className="text-sm text-text-muted">{`${t.assembly}, -${level}`}</figcaption>
          <pre aria-live="polite" className="mt-1 max-h-96 overflow-auto rounded bg-surface p-3 font-mono text-sm">{text}</pre>
        </figure>
      )}
    </div>
  );
}
