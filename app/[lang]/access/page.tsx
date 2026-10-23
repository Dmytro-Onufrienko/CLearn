import { Suspense } from "react";
import { AccessForm } from "@/src/AccessForm";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";

export default async function AccessPage() {
  const [t, locale] = [await getDictionary(), await getLocale()];
  return (
    <div className="max-w-sm">
      <title>{`${t.access.title} · CLearn`}</title>
      <h1 className="text-2xl font-semibold">{t.access.title}</h1>
      <Suspense>
        <AccessForm locale={locale} t={t.access} />
      </Suspense>
    </div>
  );
}
