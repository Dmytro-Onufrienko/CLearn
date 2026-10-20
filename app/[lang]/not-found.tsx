import Link from "next/link";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";

export default async function NotFound() {
  const [t, locale] = [await getDictionary(), await getLocale()];
  return (
    <main className="mx-auto max-w-reading px-6 py-16">
      <title>{t.notFound.title}</title>
      <h1 className="text-2xl font-semibold">{t.notFound.title}</h1>
      <Link href={`/${locale}`} className="mt-4 inline-block text-accent underline">
        {t.notFound.back}
      </Link>
    </main>
  );
}
