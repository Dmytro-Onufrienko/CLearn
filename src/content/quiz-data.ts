/** A topic's questions in one language, as the Quiz component takes them (server side). */
import { allQuizzes } from "content-collections";
import type { Locale } from "../i18n/config";
import type { QuizQuestion } from "./Quiz";

const text = (t: string | { uk: string; en: string }, locale: Locale) => (typeof t === "string" ? t : t[locale]);

export function quizOf(topic: string, locale: Locale): QuizQuestion[] | null {
  const quiz = allQuizzes.find((q) => q.topic === topic);
  return (
    quiz?.questions.map((q) => ({
      kind: q.kind,
      question: q.question[locale],
      ...(q.code && { code: q.code }),
      options: q.options.map((o) => text(o.text, locale)),
      correct: q.options.flatMap((o, i) => (o.correct ? [i] : [])),
      answers: q.answers,
      explain: q.explain[locale],
    })) ?? null
  );
}
