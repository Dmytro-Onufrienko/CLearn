import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, hasAccess } from "@/src/access";
import { checkEnv } from "@/src/env";
import { defaultLocale, hasLocale, LOCALE_COOKIE, splitLocale } from "@/src/i18n/config";
import { setupRequiredResponse } from "@/src/setup-page";

export async function proxy(request: NextRequest) {
  // Runs before any page renders, so a misconfigured deployment never renders or leaks page content.
  const env = checkEnv();
  if (!env.ok) return setupRequiredResponse(env.problems);

  const { pathname, search } = request.nextUrl;
  const [locale, rest] = splitLocale(pathname);
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const target = locale ?? (hasLocale(saved) ? saved : defaultLocale);

  // Access (FR-ACC): everything but the password page and its handler needs the access cookie.
  const open = pathname === "/api/access" || rest === "/access";
  if (!open && !(await hasAccess(request.cookies.get(ACCESS_COOKIE)?.value, env.values.ACCESS_PASSWORD as string))) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "access password required" }, { status: 401 });
    const url = new URL(`/${target}/access`, request.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  // Pages live under /uk or /en. A page URL without a locale goes to the saved one, else Ukrainian.
  // The cookie is only read here; LanguageSwitch writes it on a click (prefetches pass through here too).
  if (pathname === "/api" || pathname.startsWith("/api/") || locale) return NextResponse.next();
  return NextResponse.redirect(new URL(`/${target}${pathname === "/" ? "" : pathname}${search}`, request.url));
}

// Static files skip the proxy: on Vercel every proxied request is a function invocation.
// Listed extensions only; a generic ".*\..*" rule would also skip .rsc and prefetch requests, which must stay gated.
export const config = {
  matcher: [
    "/((?!_next/static/|_next/image|rt/|search/|.*\\.(?:ico|svg|png|jpe?g|gif|webp|avif|woff2?|wasm|tar|br|gz|zst|bin)$|robots\\.txt$).*)",
  ],
};
