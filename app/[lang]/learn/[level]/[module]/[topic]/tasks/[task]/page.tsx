import { MDXContent } from "@content-collections/mdx/react";
import { allTasks } from "content-collections";
import Link from "next/link";
import { TrackPage } from "@/src/progress/marks";
import { notFound } from "next/navigation";
import { lessonOf } from "@/src/content/course";
import { ChatDrawer } from "@/src/ai/ChatDrawer";
import { clientTask, taskOf } from "@/src/content/task";
import { taskHref, topicHref } from "@/src/content/urls";
import { neighbours } from "@/src/content/course";
import { StepNav } from "@/src/content/StepNav";
import { Examples } from "@/src/task/Examples";
import { GateNotice } from "@/src/progress/GateNotice";
import { defaultLocale } from "@/src/i18n/config";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";
import { Hints } from "@/src/task/Hints";
import { Solution } from "@/src/task/Solution";
import { TaskWorkspace } from "@/src/task/TaskWorkspace";

// Every task of the visible course is listed (static pages); Cache Components needs at least one entry.
export function generateStaticParams() {
  const tasks = allTasks.filter((t) => lessonOf(t.topic, defaultLocale)).map((t) => {
    const [level, module, topic] = t.topic.split("/");
    return { level, module, topic, task: t.slug };
  });
  return tasks.length > 0 ? tasks : [{ level: "none", module: "none", topic: "none", task: "none" }];
}

export default async function TaskPage({ params }: PageProps<"/[lang]/learn/[level]/[module]/[topic]/tasks/[task]">) {
  const { level, module, topic, task: slug } = await params;
  const [t, locale] = [await getDictionary(), await getLocale()];
  const data = taskOf(`${level}/${module}/${topic}/${slug}`, locale);
  if (!data) notFound();
  const { task, lesson, statement, hints, note } = data;
  const href = taskHref(locale, task.id);
  const { previous, next, previousTopic } = neighbours(locale, href);

  return (
    <article className="mx-auto max-w-reading">
      <title>{`${statement.title} · CLearn`}</title>
      <TrackPage path={href} />
      <GateNotice topic={task.topic} previous={previousTopic} t={t.gate} />
      <p className="text-sm text-text-muted">
        <Link href={topicHref(locale, task.topic)} className="hover:text-accent">
          {lesson.title}
        </Link>{" "}
        · {t.task.difficulty[task.difficulty]}
        {task.optional && ` · ${t.path.optional}`}
      </p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">{statement.title}</h1>
      <div className="lesson mt-6">
        <MDXContent code={statement.body} />
      </div>
      {statement.sections && <Examples task={task} t={t.task} />}
      <TaskWorkspace task={clientTask(task)} runtime={lesson.runtime} locale={locale} t={t.task} lessonT={t.lesson} editorT={t.editor} />
      <Hints id={task.id} hints={hints.map((h) => ({ title: h.title, body: <MDXContent code={h.body} /> }))} labels={t.task} />
      <Solution id={task.id} labels={t.task}>
        {task.reference.map((f) => (
          <figure key={f.path} className="mt-3">
            <figcaption className="font-mono text-sm text-text-muted">{f.path}</figcaption>
            <pre className="mt-1 overflow-x-auto rounded border border-border bg-surface p-3 font-mono text-sm">{f.content}</pre>
          </figure>
        ))}
        <div className="lesson mt-4">
          <MDXContent code={note.body} />
        </div>
      </Solution>
      <StepNav previous={previous} next={next} t={t.path} />
      <ChatDrawer page={{ kind: "task", title: statement.title, text: statement.content }} locale={locale} t={t.ai} />
    </article>
  );
}
