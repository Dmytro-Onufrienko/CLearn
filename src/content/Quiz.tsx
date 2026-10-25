"use client";

/**
 * "Check yourself" and test questions (redesign §3). In a lesson every question is checked on its own and can be
 * retried until it is right; the theory is done when all are right. In a test or exam the learner answers everything,
 * then submits: at TEST_PASS_PERCENT or more it passes, otherwise it can be taken again.
 */
import { useState } from "react";
import type { Dictionary } from "../i18n/dictionary";
import { recordQuiz, useProgress } from "../progress/store";

export const TEST_PASS_PERCENT = 80;

export type QuizQuestion = { kind: "single" | "multiple" | "answer"; question: string; code?: string; options: string[]; correct: number[]; answers: string[]; explain: string };
type Answer = { picked: number[]; text: string };

const normalize = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k]));

function isRight(q: QuizQuestion, a: Answer): boolean {
  if (q.kind === "answer") return q.answers.some((x) => normalize(x) === normalize(a.text));
  return a.picked.length === q.correct.length && q.correct.every((i) => a.picked.includes(i));
}

/** Text with `inline code`. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded bg-surface-raised px-1 font-mono text-[0.9em]">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Quiz({ topic, mode, questions, t }: { topic: string; mode: "lesson" | "test"; questions: QuizQuestion[]; t: Dictionary["quiz"] }) {
  const passedBefore = useProgress().read[topic] === true;
  const [answers, setAnswers] = useState<Answer[]>(() => questions.map(() => ({ picked: [], text: "" })));
  // Lesson: which questions were checked and the result; test: everything is checked at once on submit.
  const [checked, setChecked] = useState<(boolean | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const update = (i: number, change: Partial<Answer>) => setAnswers((all) => all.map((a, j) => (j === i ? { ...a, ...change } : a)));
  const right = checked.filter((c) => c === true).length;
  const percent = Math.round((questions.map((q, i) => isRight(q, answers[i]!)).filter(Boolean).length / questions.length) * 100);

  function check(i: number) {
    const ok = isRight(questions[i]!, answers[i]!);
    const next = checked.map((c, j) => (j === i ? ok : c));
    setChecked(next);
    if (next.every((c) => c === true)) recordQuiz(topic, 100, true);
  }

  function submit() {
    setChecked(questions.map((q, i) => isRight(q, answers[i]!)));
    setSubmitted(true);
    recordQuiz(topic, percent, percent >= TEST_PASS_PERCENT);
  }

  function retry() {
    setAnswers(questions.map(() => ({ picked: [], text: "" })));
    setChecked(questions.map(() => null));
    setSubmitted(false);
  }

  const showResult = (i: number) => (mode === "lesson" ? checked[i] !== null : submitted);

  return (
    <section className="mt-10" aria-labelledby="quiz-title">
      <h2 id="quiz-title" className="text-xl font-semibold">
        {mode === "lesson" ? t.title : t.testTitle}
      </h2>
      {passedBefore && <p className="mt-1 text-sm text-verdict-ac">✓ {t.passedBefore}</p>}
      <ol className="mt-4 space-y-6">
        {questions.map((q, i) => {
          const name = `q-${topic}-${i}`;
          const result = showResult(i) ? checked[i] : null;
          return (
            <li key={i} className="rounded border border-border bg-surface p-4">
              <fieldset>
                <legend className="font-semibold">
                  {i + 1}. <Inline text={q.question} />
                </legend>
                {q.code && <pre className="mt-2 overflow-x-auto rounded bg-bg p-3 font-mono text-sm">{q.code}</pre>}
                {q.kind === "answer" ? (
                  <label className="mt-3 block text-sm text-text-muted">
                    {t.answerLabel}
                    <input
                      type="text"
                      value={answers[i]!.text}
                      onChange={(e) => update(i, { text: e.target.value })}
                      onKeyDown={(e) => e.key === "Enter" && mode === "lesson" && (e.preventDefault(), check(i))}
                      className="mt-1 block w-full max-w-xs rounded border border-border-control bg-bg px-2 py-1 font-mono text-text"
                    />
                  </label>
                ) : (
                  <>
                    <p className="mt-1 text-sm text-text-muted">{q.kind === "single" ? t.chooseOne : t.chooseMany}</p>
                    <ul className="mt-2 space-y-1.5">
                      {q.options.map((option, o) => (
                        <li key={o}>
                          <label className="flex cursor-pointer items-start gap-2">
                            <input
                              type={q.kind === "single" ? "radio" : "checkbox"}
                              name={name}
                              checked={answers[i]!.picked.includes(o)}
                              onChange={(e) =>
                                update(i, { picked: q.kind === "single" ? [o] : e.target.checked ? [...answers[i]!.picked, o] : answers[i]!.picked.filter((x) => x !== o) })
                              }
                              className="mt-1.5 accent-[var(--accent)]"
                            />
                            <span>
                              <Inline text={option} />
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </fieldset>
              {mode === "lesson" && checked[i] !== true && (
                <button type="button" onClick={() => check(i)} className="mt-3 rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
                  {t.check}
                </button>
              )}
              <div aria-live="polite">
                {result !== null && (
                  <div className={`mt-3 rounded border-l-2 px-3 py-2 text-sm ${result ? "border-verdict-ac" : "border-verdict-wa"}`}>
                    <p className={`font-semibold ${result ? "text-verdict-ac" : "text-verdict-wa"}`}>{result ? t.correct : t.wrong}</p>
                    {(result || mode === "test") && (
                      <p className="mt-1">
                        <Inline text={q.explain} />
                      </p>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-4" aria-live="polite">
        {mode === "lesson" ? (
          <p className={`text-sm ${right === questions.length ? "font-semibold text-verdict-ac" : "text-text-muted"}`}>
            {right === questions.length ? t.lessonPassed : fill(t.progress, { n: right, total: questions.length })}
          </p>
        ) : submitted ? (
          <div>
            <p className={`font-semibold ${percent >= TEST_PASS_PERCENT ? "text-verdict-ac" : "text-verdict-wa"}`}>
              {fill(t.score, { score: percent, need: TEST_PASS_PERCENT })} — {percent >= TEST_PASS_PERCENT ? t.testPassed : t.testFailed}
            </p>
            <button type="button" onClick={retry} className="mt-2 rounded border border-border-control px-3 py-1 text-sm hover:bg-surface-raised">
              {t.retry}
            </button>
          </div>
        ) : (
          <button type="button" onClick={submit} className="rounded border border-accent px-3 py-1 font-semibold">
            {t.submit}
          </button>
        )}
      </div>
    </section>
  );
}
