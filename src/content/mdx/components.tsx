/**
 * Components of lesson pages (spec §5). Authors write ```c run / ```c fragment blocks, <Standard min="c99" /> and
 * <RealHardware>…</RealHardware> (remark-lesson.ts turns code blocks into CodeBlock); the page adds UnclearSection.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/src/i18n/config";
import type { Dictionary } from "@/src/i18n/dictionary";
import { topicHref } from "../urls";
import { AsmView } from "./asm-view";
import { CodeRunner } from "./code-runner";

type Runtime = "wasm" | "emulator" | "linux";
export type LessonContext = { t: Dictionary["lesson"]; editorT: Dictionary["editor"]; locale: Locale; runtime: Runtime; std: string };

/** "c99" → "C99", "gnu11" → "GNU C11", "c++17" → "C++17". */
export function standardName(std: string): string {
  const gnu = std.startsWith("gnu");
  const base = std.replace(/^gnu/, "c").toUpperCase();
  return gnu ? `GNU ${base}` : base;
}

/** A block without std= uses the lesson's standard when it fits the block's language, else that language's default. */
export function defaultStd(lang: string, lessonStd: string): string {
  const cppStd = lessonStd.includes("++");
  if (lang === "cpp") return cppStd ? lessonStd : "c++17";
  return cppStd ? "c17" : lessonStd;
}

/** FR-LES-3: the minimum standard of what the lesson shows, e.g. "C99+". */
export function Standard({ min, t }: { min: string; t: Dictionary["lesson"] }) {
  return (
    <span title={t.standard.replace("{std}", standardName(min))} className="inline-block rounded border border-border-control px-1.5 font-mono text-xs leading-5 text-text-muted">
      {standardName(min)}+
    </span>
  );
}

/** FR-LES-4: what an emulated chip does differently from a real one. */
export function RealHardware({ children, t }: { children: ReactNode; t: Dictionary["lesson"] }) {
  return (
    <aside className="my-4 border-l-2 border-verdict-limit bg-surface px-4 py-3">
      <p className="text-sm font-semibold">{t.realHardware}</p>
      <div className="mt-1">{children}</div>
    </aside>
  );
}

type CodeBlockProps = { lang: string; code: string; std?: string; runtime?: Runtime; run?: boolean; stdin?: string; expected?: string; asm?: boolean };

/** FR-LES-2: code, its input and expected output, and a Run button for complete programs. */
export function CodeBlock({ lang, code, std, runtime, run, stdin, expected, asm, context }: CodeBlockProps & { context: LessonContext }) {
  const { t } = context;
  const where = runtime ?? context.runtime;
  const program = lang === "c" || lang === "cpp";
  return (
    <figure className="my-4">
      <pre className="overflow-x-auto rounded border border-border bg-surface p-3 font-mono text-sm" data-lang={lang}>
        <code>{code}</code>
      </pre>
      {program && !run && <figcaption className="mt-1 text-xs text-text-muted">{t.fragment}</figcaption>}
      {asm && <AsmView code={code} lang={lang} std={std ?? defaultStd(lang, context.std)} t={t} />}
      {run && (
        <figcaption className="mt-2">
          {stdin !== undefined && (
            <>
              <p className="text-sm text-text-muted">{t.input}</p>
              <pre className="mt-1 overflow-x-auto rounded bg-surface p-3 font-mono text-sm">{stdin}</pre>
            </>
          )}
          <p className="mt-2 text-sm text-text-muted">{t.expectedOutput}</p>
          {expected ? <pre className="mt-1 overflow-x-auto rounded bg-surface p-3 font-mono text-sm">{expected}</pre> : <p className="mt-1 text-sm text-text-muted italic">{t.noOutput}</p>}
          <CodeRunner lang={lang} code={code} std={std ?? defaultStd(lang, context.std)} runtime={where} stdin={stdin ?? ""} expected={expected ?? ""} t={t} editorT={context.editorT} locale={context.locale} />
        </figcaption>
      )}
    </figure>
  );
}

/** FR-LES-1: "If something is unclear": links to the topics the lesson builds on. Rendered by the page. */
export function UnclearSection({ prerequisites, t, locale }: { prerequisites: { id: string; title: string }[]; t: Dictionary["lesson"]; locale: Locale }) {
  if (prerequisites.length === 0) return null;
  return (
    <section className="mt-10 border-t border-border pt-6">
      <h2 className="text-xl font-semibold">{t.unclearTitle}</h2>
      <p className="mt-2 text-text-muted">{t.unclearText}</p>
      <ul className="mt-2 list-disc pl-6">
        {prerequisites.map((p) => (
          <li key={p.id}>
            <Link href={topicHref(locale, p.id)} className="text-accent underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The components map for <MDXContent components={…}> on a lesson page. */
export function lessonComponents(context: LessonContext) {
  return {
    CodeBlock: (props: CodeBlockProps) => <CodeBlock {...props} context={context} />,
    Standard: ({ min }: { min: string }) => <Standard min={min} t={context.t} />,
    RealHardware: ({ children }: { children: ReactNode }) => <RealHardware t={context.t}>{children}</RealHardware>,
  };
}
