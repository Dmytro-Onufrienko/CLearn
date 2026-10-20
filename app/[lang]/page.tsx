import { getDictionary } from "@/src/i18n/dictionary";

export default async function Home() {
  const t = await getDictionary();
  return (
    <div className="max-w-reading">
      <h1 className="text-3xl font-semibold tracking-tight">CLearn</h1>
      <p className="mt-4 text-text-muted">{t.home.tagline}</p>
    </div>
  );
}
