import { NextResponse, type NextRequest } from "next/server";
import { checkEnv } from "@/src/env";
import { defaultLocale, hasLocale, LOCALE_COOKIE, splitLocale } from "@/src/i18n/config";
import { setupRequiredResponse } from "@/src/setup-page";

export function proxy(request: NextRequest) {
  // Runs before any page renders, so a misconfigured deployment never renders or leaks page content.
  const env = checkEnv();
  if (!env.ok) return setupRequiredResponse(env.problems);

  // Pages live under /uk or /en. A page URL without a locale goes to the saved one, else Ukrainian.
  // The cookie is only read here; LanguageSwitch writes it on a click (prefetches pass through here too).
  const { pathname, search } = request.nextUrl;
  if (pathname === "/api" || pathname.startsWith("/api/") || splitLocale(pathname)[0]) return NextResponse.next();

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const target = hasLocale(saved) ? saved : defaultLocale;
  return NextResponse.redirect(new URL(`/${target}${pathname === "/" ? "" : pathname}${search}`, request.url));
}

// Static files skip the proxy: on Vercel every proxied request is a function invocation.
// Listed extensions only; a generic ".*\..*" rule would also skip .rsc and prefetch requests, which must stay gated.
export const config = {
  matcher: [
    "/((?!_next/static/|_next/image|rt/|search/|.*\\.(?:ico|svg|png|jpe?g|gif|webp|avif|woff2?|wasm|tar|br|gz|zst|bin)$|robots\\.txt$).*)",
  ],
};
