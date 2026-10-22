"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Dictionary } from "@/src/i18n/dictionary";
import { DEFAULT_LIMITS, type Runtime } from "@/src/runtime/types";
import { describeRun } from "./run-result";

type Props = { lang: string; code: string; std: string; runtime: "wasm" | "linux"; stdin: string; expected: string; t: Dictionary["lesson"]; editorT: Dictionary["editor"] };

// Loaded only when the learner opens the editor: lesson pages do not ship Monaco (NFR-2).
const CodeEditor = dynamic(() => import("@/src/editor/CodeEditor"), { ssr: false });
type Outcome = { kind: "error"; title: string; text: string } | ({ kind: "output" } & ReturnType<typeof describeRun>);

// One runtime of each kind per page, created on the first run (the compiler is downloaded only then).
const runtimes = new Map<string, Promise<Runtime>>();
function runtimeFor(kind: "wasm" | "linux"): Promise<Runtime> {
  let runtime = runtimes.get(kind);
  if (!runtime) {
    runtime = kind === "wasm" ? import("@/src/runtime/wasm/browser").then((m) => m.createWasmRuntime()) : import("@/src/runtime/linux/browser").then((m) => m.createLinuxRuntime());
    runtime.catch(() => runtimes.delete(kind)); // a failed download is tried again on the next click
    runtimes.set(kind, runtime);
  }
  return runtime;
}

const pre = "mt-1 overflow-x-auto rounded bg-surface p-3 font-mono text-sm";

/** Runs a lesson's code block (or its edited copy) in the browser and compares the output with the expected one. */
export function CodeRunner({ lang, code, std, runtime, stdin, expected, t, editorT }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "running">("idle");
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(code);
  const language = lang === "cpp" ? "cpp" : "c";
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  async function run() {
    if (state !== "idle") return;
    setState("loading");
    let rt: Runtime;
    try {
      rt = await runtimeFor(runtime);
      await rt.load();
    } catch (error) {
      setState("idle");
      return setOutcome({ kind: "error", title: t.loadFailed, text: error instanceof Error ? error.message : String(error) });
    }
    setState("running");
    try {
      const compiled = await rt.compile({ files: [{ path: `main.${language}`, content: editing ? current : code }], language, std, optimization: "O1" });
      if (!compiled.ok) return setOutcome({ kind: "error", title: t.compileError, text: compiled.log });
      setOutcome({ kind: "output", ...describeRun(await rt.run(compiled.artifact, { stdin, limits: DEFAULT_LIMITS }), stdin, expected, t) });
    } catch (error) {
      setOutcome({ kind: "error", title: t.runFailed, text: error instanceof Error ? error.message : String(error) });
    } finally {
      setState("idle");
    }
  }

  const busy = state !== "idle";
  return (
    <div className="mt-2">
      {/* aria-disabled, not disabled: the button keeps keyboard focus while the program runs. */}
      {editing && <CodeEditor value={current} onChange={setCurrent} starter={code} language={language} t={editorT} />}
      <div className={`flex gap-2 ${editing ? "mt-2" : ""}`}>
        <button type="button" onClick={run} aria-disabled={busy} className="rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised aria-disabled:opacity-60">
          {state === "loading" ? t.loading : state === "running" ? t.running : t.run}
        </button>
        <button type="button" onClick={() => setEditing(!editing)} aria-expanded={editing} className="rounded px-3 py-1 text-sm text-text-muted underline hover:text-text">
          {editing ? t.closeEditor : t.openInEditor}
        </button>
      </div>
      <div className="mt-2" aria-live="polite">
        {outcome?.kind === "error" && (
          <>
            <p className="text-sm text-text-muted">{outcome.title}</p>
            <pre className={pre}>{outcome.text}</pre>
          </>
        )}
        {outcome?.kind === "output" && (
          <>
            <p className="text-sm text-text-muted">{t.actualOutput}</p>
            {outcome.stdout ? <pre className={pre}>{outcome.stdout}</pre> : <p className="mt-1 text-sm text-text-muted italic">{t.noOutput}</p>}
            {outcome.stderr && (
              <>
                <p className="mt-2 text-sm text-text-muted">{t.errorOutput}</p>
                <pre className={pre}>{outcome.stderr}</pre>
              </>
            )}
            <p className={`mt-1 text-sm ${outcome.matches ? "text-verdict-ac" : "text-verdict-wa"}`}>
              {outcome.note ? `${outcome.note}. ` : ""}
              {outcome.matches ? t.matches : t.differs}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
