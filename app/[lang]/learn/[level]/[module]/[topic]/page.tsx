import { MDXContent } from "@content-collections/mdx/react";
import Link from "next/link";
import { TrackPage } from "@/src/progress/marks";
import { notFound } from "next/navigation";
import { lessonOf, topicOrder } from "@/src/content/course";
import { lessonComponents, Standard, UnclearSection } from "@/src/content/mdx/components";
import { MarkRead } from "@/src/content/MarkRead";
import { ChatDrawer } from "@/src/ai/ChatDrawer";
import { tasksOf } from "@/src/content/task";
import { topicHref } from "@/src/content/urls";
import { allStatements } from "content-collections";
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
  const order = topicOrder(locale);
  const index = order.findIndex((x) => x.id === id);
  const [previous, next] = [order[index - 1], order[index + 1]];
  const prerequisites = lesson.prerequisites.map((p) => ({ id: p, title: lessonOf(p, locale)?.title ?? p }));
  const std = lesson.standard ?? "c17";

  return (
    <article className="mx-auto max-w-reading">
      <title>{`${lesson.title} · CLearn`}</title>
      <TrackPage path={topicHref(locale, id)} />
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="mt-2 flex items-center gap-2 text-text-muted">
          {lesson.summary}
          {lesson.standard && <Standard min={lesson.standard} t={t.lesson} />}
        </p>
      </header>
      <div className="lesson mt-8">
        <MDXContent code={lesson.body} components={lessonComponents({ t: t.lesson, editorT: t.editor, locale, runtime: lesson.runtime, std })} />
      </div>
      {tasksOf(id).length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">{t.task.tasks}</h2>
          <ol className="mt-3 space-y-2">
            {tasksOf(id).map((task) => (
              <li key={task.id}>
                <Link href={`${topicHref(locale, id)}/tasks/${task.slug}`} className="text-accent underline">
                  {allStatements.find((s) => s.task === task.id && s.locale === locale)?.title}
                </Link>{" "}
                <span className="text-sm text-text-muted">· {t.task.difficulty[task.difficulty]}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      <UnclearSection prerequisites={prerequisites} t={t.lesson} locale={locale} />
      <footer className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
        {previous ? (
          <Link href={topicHref(locale, previous.id)} rel="prev" className="text-sm hover:text-accent">
            ← {t.lesson.previous}: {previous.title}
          </Link>
        ) : (
          <span />
        )}
        <MarkRead topic={id} labels={t.lesson} />
        {next ? (
          <Link href={topicHref(locale, next.id)} rel="next" className="text-sm hover:text-accent">
            {t.lesson.next}: {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </footer>
      <ChatDrawer page={{ kind: "lesson", title: lesson.title, text: lesson.content }} locale={locale} t={t.ai} />
    </article>
  );
}
