"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { locales, rememberLocale, splitLocale, type Locale } from "./config";

/**
 * Same page in the other language. The choice is remembered only here, on an actual click:
 * the proxy cannot tell link prefetches from visits, so it must never write the cookie.
 * Switching is a full page load: the root layout (with <html lang> and the theme boot script) lives under
 * [lang], and a client-side switch would re-render <html> and drop the theme attribute.
 */
export function LanguageSwitch({ current, labels }: { current: Locale; labels: Record<Locale, string> & { label: string } }) {
  const [, rest] = splitLocale(usePathname());
  const hrefFor = (locale: Locale) => `/${locale}${rest === "/" ? "" : rest}`;

  function choose(event: MouseEvent<HTMLAnchorElement>, locale: Locale) {
    rememberLocale(locale);
    // Keep query and #hash; let modified clicks (new tab/window) use the plain link.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    window.location.assign(hrefFor(locale) + window.location.search + window.location.hash);
  }

  return (
    <nav aria-label={labels.label} className="flex gap-3 text-sm">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={hrefFor(locale)}
          prefetch={false}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "page" : undefined}
          onClick={(event) => choose(event, locale)}
          onAuxClick={() => rememberLocale(locale)}
          className="text-text-muted hover:text-text aria-[current]:text-accent"
        >
          {labels[locale]}
        </Link>
      ))}
    </nav>
  );
}
