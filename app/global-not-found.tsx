import type { Metadata } from "next";
import Link from "next/link";
import { en } from "@/src/i18n/en";
import { uk } from "@/src/i18n/uk";
import { themeBootScript } from "@/src/theme/theme";
import { fontVariables } from "./fonts";
import "./globals.css";

// URLs that match no route never reach the [lang] layout, so the locale is unknown here: show both languages.
// "/" lets proxy.ts send the owner to their saved locale.

export const metadata: Metadata = {
  title: `${uk.notFound.title} / ${en.notFound.title}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="uk" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <main className="mx-auto max-w-reading px-6 py-16">
          <h1 className="text-2xl font-semibold">{uk.notFound.title}</h1>
          <p lang="en" className="mt-1 text-text-muted">
            {en.notFound.title}
          </p>
          <Link href="/" className="mt-6 inline-block text-accent underline">
            {uk.notFound.back} / <span lang="en">{en.notFound.back}</span>
          </Link>
        </main>
      </body>
    </html>
  );
}
