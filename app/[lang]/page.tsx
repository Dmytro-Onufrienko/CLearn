import { courseTree } from "@/src/content/course";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";
import { Overview } from "@/src/progress/Overview";

export default async function Home() {
  const [t, locale] = [await getDictionary(), await getLocale()];
  const levels = courseTree(locale).map((level) => ({ slug: level.slug, title: level.title, topics: level.modules.flatMap((m) => m.topics.map((x) => ({ id: x.id, tasks: x.tasks }))) }));
  return (
    <div className="mx-auto max-w-reading">
      <h1 className="text-3xl font-semibold tracking-tight">CLearn</h1>
      <p className="mt-4 text-text-muted">{t.home.tagline}</p>
      <Overview levels={levels} t={t.progress} />
    </div>
  );
}
