import { MDXContent } from "@content-collections/mdx/react";
import Link from "next/link";
import { TrackPage } from "@/src/progress/marks";
import { notFound } from "next/navigation";
import { lessonOf, neighbours, topicOrder } from "@/src/content/course";
import { lessonComponents, Standard, UnclearSection } from "@/src/content/mdx/components";
import { ChatDrawer } from "@/src/ai/ChatDrawer";
import { Quiz } from "@/src/content/Quiz";
import { quizOf } from "@/src/content/quiz-data";
import { StepNav } from "@/src/content/StepNav";
import { topicHref } from "@/src/content/urls";
import { AutoRead } from "@/src/progress/AutoRead";
import { GateNotice } from "@/src/progress/GateNotice";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";
import { defaultLocale } from "@/src/i18n/config";

// Every topic is listed, so lesson pages are static and unknown ones get the server-rendered 404 (plan §3.1).
// With Cache Components the list must not be empty: a course without topics yet gets one placeholder that 404s.
export function generateStaticParams() {
  const topics = topicOrder(defaultLocale).map(({ id }) => {
    const [level, module, topic] = id.split("/");
    return { level, module, topic };
  });
  return topics.length > 0 ? topics : [{ level: "none", module: "none", topic: "none" }];
}

export default async function LessonPage({ params }: PageProps<"/[lang]/learn/[level]/[module]/[topic]">) {
  const { level, module, topic } = await params;
  const [t, locale] = [await getDictionary(), await getLocale()];
  const id = `${level}/${module}/${topic}`;
  const lesson = lessonOf(id, locale);
  if (!lesson) notFound();
  const href = topicHref(locale, id);
  const { previous, next, previousTopic, topic: summary } = neighbours(locale, href);
  const prerequisites = lesson.prerequisites.map((p) => ({ id: p, title: lessonOf(p, locale)?.title ?? p }));
  const std = lesson.standard ?? "c17";
  const questions = quizOf(id, locale);

  return (
    <article className="mx-auto max-w-reading">
      <title>{`${lesson.title} · CLearn`}</title>
      <TrackPage path={href} />
      <GateNotice topic={id} previous={previousTopic} t={t.gate} />
      <header>
        {lesson.kind !== "lesson" && <p className="text-sm font-semibold text-accent">{lesson.kind === "test" ? t.path.test : t.path.exam}</p>}
        <h1 className="text-3xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="mt-2 flex items-center gap-2 text-text-muted">
          {lesson.summary}
          {lesson.standard && <Standard min={lesson.standard} t={t.lesson} />}
        </p>
      </header>
      <div className="lesson mt-8">
        <MDXContent code={lesson.body} components={lessonComponents({ t: t.lesson, editorT: t.editor, locale, runtime: lesson.runtime, std })} />
      </div>
      {questions ? <Quiz topic={id} mode={lesson.kind === "lesson" ? "lesson" : "test"} questions={questions} t={t.quiz} /> : <AutoRead topic={id} />}
      {summary && summary.tasks.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">{t.task.tasks}</h2>
          <ol className="mt-3 space-y-2">
            {summary.tasks.map((task) => (
              <li key={task.id}>
                <Link href={task.href} className="text-accent underline">
                  {task.title}
                </Link>
                {task.optional && <span className="text-sm text-text-muted"> · {t.path.optional}</span>}
              </li>
            ))}
          </ol>
        </section>
      )}
      <UnclearSection prerequisites={prerequisites} t={t.lesson} locale={locale} />
      <StepNav previous={previous} next={next} t={t.path} />
      <ChatDrawer page={{ kind: "lesson", title: lesson.title, text: lesson.content }} locale={locale} t={t.ai} />
    </article>
  );
}
