import { getDictionary, getLocale } from "@/src/i18n/dictionary";
import { LanguageSwitch } from "@/src/i18n/LanguageSwitch";

export default async function Home() {
  const [t, locale] = [await getDictionary(), await getLocale()];
  return (
    <main className="mx-auto max-w-reading px-6 py-16">
      <LanguageSwitch current={locale} labels={t.language} />
      <h1 className="mt-12 text-3xl font-semibold tracking-tight">CLearn</h1>
      <p className="mt-4 text-text-muted">{t.home.tagline}</p>
    </main>
  );
}
