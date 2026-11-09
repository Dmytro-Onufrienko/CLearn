"use client";

/**
 * Task page workspace (G3-08, G3-10): file tabs, standard selector, run on the examples or on own input, submit with
 * verdict and metrics vs the ideal (FR-RUN-*, FR-MET-*). The draft is kept in this browser until the sync of Gate 4.
 */
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import type { ClientTask as TaskData } from "@/src/content/task";
import { formatBytes } from "@/src/i18n/bytes";
import type { Locale } from "@/src/i18n/config";
import type { Dictionary } from "@/src/i18n/dictionary";
import type { Classification } from "@/src/judge/complexity";
import { compileRequest, judge, runRequest, type JudgeResult } from "@/src/judge/judge";
import { faultText } from "@/src/content/mdx/run-result";
import { pageRuntime } from "@/src/runtime/page-runtimes";
import type { Diagnostic, RunResult } from "@/src/runtime/types";
import { askAi, setAiContext } from "@/src/ai/bridge";
import { judgeTask } from "./judging";
import { addSubmission, markSolved, progressNow, saveDraft, useProgress } from "@/src/progress/store";

const CodeEditor = dynamic(() => import("@/src/editor/CodeEditor"), { ssr: false });

type Props = { task: TaskData; runtime: "wasm" | "linux" | "emulator"; locale: Locale; t: Dictionary["task"]; lessonT: Dictionary["lesson"]; editorT: Dictionary["editor"] };
type Explanation = { id: string; title: string; text: string };
type Outcome =
  | { kind: "judge"; result: JudgeResult; explanations: Explanation[]; idealBytes: number | null }
  | { kind: "custom"; run: RunResult }
  | { kind: "error"; text: string };

const pre = "mt-1 max-h-60 overflow-auto rounded bg-surface p-2 font-mono text-sm";
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k]));

function loadDraft(task: TaskData): Record<string, string> {
  const saved = progressNow().drafts[task.id];
  return saved && task.files.every((f) => typeof saved[f] === "string") ? saved : Object.fromEntries(task.starter.map((f) => [f.path, f.content]));
}

export function TaskWorkspace({ task, runtime, locale, t, lessonT, editorT }: Props) {
  const [files, setFiles] = useState(() => loadDraft(task));
  const [active, setActive] = useState(task.files[0]!);
  const [std, setStd] = useState(task.std.default);
  const [stdin, setStdin] = useState("");
  const [busy, setBusy] = useState<"run" | "stdin" | "submit" | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([]);
  const starter = useMemo(() => Object.fromEntries(task.starter.map((f) => [f.path, f.content])), [task]);
  const provided = task.provided;
  const language = task.language;

  const history = useProgress().submissions[task.id] ?? [];
  useEffect(() => {
    const timer = setTimeout(() => saveDraft(task.id, files), 500);
    return () => clearTimeout(timer);
  }, [files, task.id]);

  const user = task.files.map((path) => ({ path, content: files[path] ?? "" }));
  useEffect(() => setAiContext({ code: user.map((f) => `// ${f.path}\n${f.content}`).join("\n\n") }));
  useEffect(() => setAiContext({ verdict: outcome ? describeOutcome(outcome, task, t) : undefined }), [outcome, task, t]);

  async function act(kind: "run" | "stdin" | "submit") {
    if (busy) return;
    setBusy(kind);
    try {
      const rt = await pageRuntime(runtime);
      await rt.load();
      let idealBytes: number | null = null;
      const jt = judgeTask(task, rt, std, ({ bytes }) => (idealBytes = bytes));
      if (kind === "stdin") {
        const compiled = await rt.compile(compileRequest(jt, user));
        setDiagnostics(compiled.diagnostics);
        if (!compiled.ok) return setOutcome({ kind: "judge", result: { verdict: "CE", compile: compiled }, explanations: await explanations(compiled.diagnostics), idealBytes });
        return setOutcome({ kind: "custom", run: await rt.run(compiled.artifact, runRequest(jt, stdin)) });
      }
      const result = await judge(rt, jt, user, kind === "run" ? "run" : "submit");
      setDiagnostics(result.compile.diagnostics);
      if (kind === "submit") {
        if (result.verdict === "AC") markSolved(task.id);
        const c = "complexity" in result ? result.complexity : undefined;
        addSubmission(task.id, { at: new Date().toISOString(), verdict: result.verdict, std, files: { ...files }, time: c?.time.class, memory: c?.memory.class, memoryBytes: c?.samples.at(-1)?.memoryBytes });
      }
      setOutcome({ kind: "judge", result, explanations: result.verdict === "CE" ? await explanations(result.compile.diagnostics) : [], idealBytes });
    } catch (error) {
      setOutcome({ kind: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setBusy(null);
    }
  }

  async function explanations(list: Diagnostic[]): Promise<Explanation[]> {
    const { explain } = await import("@/src/editor/explain");
    const found = list.map((d) => explain(d, locale)).filter((e): e is Explanation => e !== null);
    return [...new Map(found.map((e) => [e.id, e])).values()];
  }

  const shown = [...task.files, ...provided.map((f) => f.path)];
  const readOnly = !task.files.includes(active);
  const button = "rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised aria-disabled:opacity-60";

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label={t.files} className="flex gap-1">
          {shown.map((path) => (
            <button key={path} role="tab" aria-selected={path === active} onClick={() => setActive(path)} className={`rounded-t border-b-2 px-3 py-1 font-mono text-sm ${path === active ? "border-accent" : "border-transparent text-text-muted"}`}>
              {path}
              {!task.files.includes(path) && <span className="text-xs"> ({t.readOnly})</span>}
            </button>
          ))}
        </div>
        {task.std.allowed.length > 1 && (
          <label className="text-sm text-text-muted">
            {t.standard}{" "}
            <select value={std} onChange={(e) => setStd(e.target.value as typeof std)} className="rounded border border-border-control bg-surface px-2 py-1 text-text">
              {task.std.allowed.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <CodeEditor
        value={readOnly ? provided.find((f) => f.path === active)!.content : files[active] ?? ""}
        onChange={(value) => !readOnly && setFiles((all) => ({ ...all, [active]: value }))}
        starter={starter[active] ?? ""}
        language={language}
        std={std}
        file={active}
        diagnostics={diagnostics}
        locale={locale}
        readOnly={readOnly}
        t={editorT}
      />
      <div className="mt-3 flex flex-wrap items-start gap-2">
        <button type="button" className={button} aria-disabled={busy !== null} onClick={() => act("run")}>
          {busy === "run" ? t.checking : t.runExamples}
        </button>
        <button type="button" className={`${button} border-accent font-semibold`} aria-disabled={busy !== null} onClick={() => act("submit")}>
          {busy === "submit" ? t.checking : t.submit}
        </button>
      </div>
      <details className="mt-3">
        <summary className="cursor-pointer text-sm text-text-muted">{t.runStdin}</summary>
        <label className="mt-2 block text-sm text-text-muted">
          {t.stdin}
          <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={4} className="mt-1 block w-full rounded border border-border-control bg-surface p-2 font-mono text-sm text-text" />
        </label>
        <button type="button" className={`${button} mt-2`} aria-disabled={busy !== null} onClick={() => act("stdin")}>
          {busy === "stdin" ? t.checking : t.runStdin}
        </button>
      </details>
      {history.length > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-text-muted">{fill(t.history, { n: history.length })}</summary>
          <ul className="mt-2 space-y-1 text-sm">
            {history.map((s) => (
              <li key={s.at} className="flex items-center gap-3">
                <span className={verdictColor[s.verdict as keyof typeof verdictColor]}>{t.verdicts[s.verdict as keyof typeof t.verdicts]}</span>
                <span className="text-text-muted">{new Date(s.at).toLocaleString(locale)}</span>
                {s.time && <span className="text-text-muted">{s.time}</span>}
                <button type="button" className="underline" onClick={() => (setFiles({ ...s.files }), setStd(s.std as typeof std))}>
                  {t.openSubmission}
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
      <div aria-live="polite" className="mt-4">
        {outcome?.kind === "error" && <pre className={`${pre} text-verdict-re`}>{outcome.text}</pre>}
        {outcome?.kind === "custom" && <CustomRun run={outcome.run} t={t} lessonT={lessonT} />}
        {outcome?.kind === "judge" && <Verdict outcome={outcome} task={task} locale={locale} t={t} lessonT={lessonT} />}
        {outcome?.kind === "judge" && outcome.result.verdict !== "AC" && (
          <button type="button" className={`${button} mt-3`} onClick={() => askAi(outcome.result.verdict === "CE" ? lessonT.askAiCompile : t.askAiVerdict)}>
            {lessonT.askAi}
          </button>
        )}
      </div>
    </section>
  );
}

function CustomRun({ run, t, lessonT }: { run: RunResult; t: Dictionary["task"]; lessonT: Dictionary["lesson"] }) {
  return (
    <div>
      <p className="text-sm text-text-muted">{t.customOutput}</p>
      <pre className={pre}>{run.stdout || lessonT.noOutput}</pre>
      {run.stderr && <pre className={`${pre} text-text-muted`}>{run.stderr}</pre>}
      {run.fault && <p className="mt-1 text-sm text-verdict-re">{faultText(run.fault, lessonT)}</p>}
      {!run.fault && run.exitCode !== 0 && <p className="mt-1 text-sm text-verdict-re">{`${lessonT.exitCode}: ${run.exitCode}`}</p>}
    </div>
  );
}

/** The last result as text for the AI chat: the verdict and the compile log or the first failing visible test. */
function describeOutcome(outcome: Outcome, task: TaskData, t: Dictionary["task"]): string {
  if (outcome.kind === "error") return outcome.text;
  if (outcome.kind === "custom") return `stdout:\n${outcome.run.stdout}\nstderr:\n${outcome.run.stderr}${outcome.run.fault ? `\nfault: ${outcome.run.fault.type}` : ""}`;
  const { result } = outcome;
  const lines = [`${result.verdict} (${t.verdicts[result.verdict]})`];
  if (result.verdict === "CE") lines.push(result.compile.log);
  if ("tests" in result) {
    const failed = result.tests.find((x) => x.verdict !== "AC");
    if (failed?.hidden) lines.push(`hidden test ${failed.index + 1}: ${failed.verdict}${failed.fault ? ` (${failed.fault.type})` : ""}`);
    else if (failed) lines.push(`test ${failed.index + 1}: ${failed.verdict}`, `input:\n${failed.input}`, `expected:\n${failed.expected}`, `actual:\n${failed.run.stdout}`);
  }
  if ("complexity" in result && result.complexity) lines.push(`complexity: time ${result.complexity.time.class ?? "?"}, memory ${result.complexity.memory.class ?? "?"}; ideal ${task.complexity?.time}, ${task.complexity?.memory}`);
  return lines.join("\n");
}

const verdictColor = { AC: "text-verdict-ac", WA: "text-verdict-wa", CE: "text-verdict-ce", RE: "text-verdict-re", MLE: "text-verdict-limit", TLE: "text-verdict-limit" } as const;

function Verdict({ outcome, task, locale, t, lessonT }: { outcome: Extract<Outcome, { kind: "judge" }>; task: TaskData; locale: Locale; t: Dictionary["task"]; lessonT: Dictionary["lesson"] }) {
  const { result, explanations, idealBytes } = outcome;
  const testName = (index: number) => {
    const test = task.tests[index]!;
    return test.hidden ? fill(t.hiddenTest, { n: task.tests.filter((x, i) => x.hidden && i <= index).length }) : fill(t.test, { n: index + 1 });
  };
  return (
    <div>
      <p className={`text-xl font-semibold ${verdictColor[result.verdict]}`} data-verdict={result.verdict}>
        {t.verdicts[result.verdict]}
      </p>
      {result.verdict === "CE" && (
        <>
          <pre className={pre}>{result.compile.log}</pre>
          {explanations.map((e) => (
            <div key={e.id} className="mt-2 rounded border-l-2 border-verdict-ce bg-surface px-3 py-2 text-sm">
              <p className="font-semibold">{e.title}</p>
              <p className="mt-1">{e.text}</p>
            </div>
          ))}
        </>
      )}
      {"tests" in result && (
        <ul className="mt-3 space-y-2">
          {result.tests.map((test) => (
            <li key={test.index} className="text-sm">
              <span className={verdictColor[test.verdict]}>{test.verdict === "AC" ? "✓" : "✗"}</span> {testName(test.index)}: {t.verdicts[test.verdict]}
              {test.hidden && test.fault && <span className="text-text-muted"> — {faultText(test.fault, lessonT)}</span>}
              {!test.hidden && test.verdict !== "AC" && (
                <div className="mt-1 grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-text-muted">{t.input}</p>
                    <pre className={pre}>{test.input}</pre>
                  </div>
                  <div>
                    <p className="text-text-muted">{t.expected}</p>
                    <pre className={pre}>{test.expected}</pre>
                  </div>
                  <div>
                    <p className="text-text-muted">{t.actual}</p>
                    <pre className={pre}>{test.run.stdout || lessonT.noOutput}</pre>
                    {test.run.fault && <p className="text-verdict-re">{faultText(test.run.fault, lessonT)}</p>}
                    {test.mismatch?.at === "checker" && <p className="text-verdict-wa">{test.mismatch.message}</p>}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {"failedSize" in result && result.failedSize && (
        <p className="mt-3 text-sm text-text-muted">
          {fill(result.verdict === "AC" ? t.slowAt : t.failedAt, { n: result.failedSize.n, verdict: t.verdicts[result.failedSize.verdict] })}
        </p>
      )}
      {"complexity" in result && result.complexity && (
        <Complexity complexity={result.complexity} task={task} idealBytes={idealBytes} locale={locale} t={t} />
      )}
    </div>
  );
}

function Complexity({ complexity, task, idealBytes, locale, t }: { complexity: NonNullable<Extract<JudgeResult, { tests: unknown }>["complexity"]>; task: TaskData; idealBytes: number | null; locale: Locale; t: Dictionary["task"] }) {
  const name = (c: Classification) => c.class ?? fill(t.between, { a: c.nearest[0], b: c.nearest[1] });
  const versus = (v: -1 | 0 | 1 | null) => (v === null ? "" : ` — ${v > 0 ? t.worse : v < 0 ? t.better : t.equal}`);
  const largest = complexity.samples.at(-1)!;
  return (
    <div className="mt-4 rounded border border-border bg-surface p-3 text-sm">
      <p>
        <span className="text-text-muted">{t.time}:</span> {t.yours}: <b>{name(complexity.time)}</b>
        {versus(complexity.vsIdeal.time)} · {t.ideal}: {task.complexity!.time}
      </p>
      <p className="mt-1">
        <span className="text-text-muted">{t.memory}:</span> {t.yours}: <b>{name(complexity.memory)}</b>, {formatBytes(largest.memoryBytes, locale)}
        {versus(complexity.vsIdeal.memory)} · {t.ideal}: {task.complexity!.memory}
        {idealBytes !== null && `, ${formatBytes(idealBytes, locale)}`}
      </p>
      <p className="mt-2 text-xs text-text-muted">{fill(t.complexityNote, { k: complexity.samples.length })}</p>
      <p className="text-xs text-text-muted">{fill(t.wallTime, { ms: Math.round(largest.wallMs) })}</p>
    </div>
  );
}
