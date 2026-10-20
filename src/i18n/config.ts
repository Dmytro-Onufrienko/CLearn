export const locales = ["uk", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uk";

/** Last language the owner chose. Written only by LanguageSwitch on click; proxy.ts only reads it (it also sees prefetches). */
export const LOCALE_COOKIE = "locale";

export const hasLocale = (value: string | undefined): value is Locale => locales.includes(value as Locale);

/** Splits "/en/levels/1" into ["en", "/levels/1"]; locale is undefined when the path has none. */
export function splitLocale(pathname: string): [Locale | undefined, string] {
  const [, first, ...rest] = pathname.split("/");
  return hasLocale(first) ? [first, "/" + rest.join("/")] : [undefined, pathname];
}

/** Browser only: remembers the owner's language choice for a year. */
export function rememberLocale(locale: Locale) {
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax${secure}`;
}
