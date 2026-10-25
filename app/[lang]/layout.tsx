import type { Metadata } from "next";
import Link from "next/link";
import { CourseTree } from "@/src/content/CourseTree";
import { SearchDialog } from "@/src/content/SearchDialog";
import { locales } from "@/src/i18n/config";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";
import { LanguageSwitch } from "@/src/i18n/LanguageSwitch";
import { themeBootScript } from "@/src/theme/theme";
import { AppearanceMenu } from "@/src/theme/AppearanceMenu";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: "CLearn", description: t.meta.description };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [t, locale] = [await getDictionary(), await getLocale()];
  return (
    // The boot script sets data-theme before paint, so <html> attributes may differ from the server HTML.
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only rounded-sm bg-accent text-accent-text focus:not-sr-only focus:fixed focus:left-4 focus:top-2.5 focus:z-20 focus:px-3 focus:py-1.5"
        >
          {t.shell.skipToContent}
        </a>
        {/* The document scrolls (keyboard scrolling works without focusing a pane); header and sidebar stay in place. */}
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-bg px-6">
          <Link href={`/${locale}`} className="text-lg font-semibold tracking-tight">
            CLearn
          </Link>
          <div className="flex items-center gap-6">
            <SearchDialog locale={locale} t={t.search} />
            <LanguageSwitch current={locale} labels={t.language} />
            <AppearanceMenu t={t.appearance} />
            <form method="post" action="/api/access">
              <input type="hidden" name="action" value="signout" />
              <input type="hidden" name="lang" value={locale} />
              <button type="submit" className="text-sm text-text-muted hover:text-text">
                {t.access.signOut}
              </button>
            </form>
          </div>
        </header>
        <div className="grid grid-cols-[18rem_1fr]">
          <nav
            aria-label={t.shell.course}
            className="sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto border-r border-border bg-surface px-6 py-6"
          >
            <p className="text-sm font-semibold text-text-muted">{t.shell.course}</p>
            <CourseTree locale={locale} tasksLabel={t.lesson.tasks} empty={t.shell.coursePlaceholder} />
          </nav>
          <main id="content" tabIndex={-1} className="min-w-0 px-10 py-10 focus:outline-none">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
