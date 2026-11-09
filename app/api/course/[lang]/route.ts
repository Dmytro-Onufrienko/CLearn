import { courseTree } from "@/src/content/course";
import { hasLocale, locales } from "@/src/i18n/config";

// The sidebar's course outline, one static JSON per language, prerendered at build. It used to be rendered into the
// layout, which put the whole outline into every page's HTML and RSC payloads (about 90 KB × 4 per page, growing
// with each page added); now the browser downloads it once per visit (src/content/CourseTree.tsx).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/course/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return Response.json({ error: "unknown language" }, { status: 404 });
  return Response.json(courseTree(lang));
}
