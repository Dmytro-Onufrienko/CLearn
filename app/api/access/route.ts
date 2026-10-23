import { NextResponse } from "next/server";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessToken, safeNext } from "@/src/access";
import { env } from "@/src/env";
import { hasLocale } from "@/src/i18n/config";

/** The password form (enter) and the sign-out button post here. */
export async function POST(request: Request) {
  const form = await request.formData();
  const lang = hasLocale(String(form.get("lang"))) ? String(form.get("lang")) : "uk";
  const back = (path: string) => NextResponse.redirect(new URL(path, request.url), 303);
  if (form.get("action") === "signout") {
    const response = back(`/${lang}/access`);
    response.cookies.delete(ACCESS_COOKIE);
    return response;
  }
  const next = safeNext(form.get("next"), `/${lang}`);
  const { ACCESS_PASSWORD } = env();
  if (form.get("password") !== ACCESS_PASSWORD) return back(`/${lang}/access?error=1&next=${encodeURIComponent(next)}`);
  const response = back(next);
  response.cookies.set(ACCESS_COOKIE, await accessToken(ACCESS_PASSWORD), {
    httpOnly: true,
    sameSite: "lax",
    secure: new URL(request.url).protocol === "https:",
    maxAge: ACCESS_MAX_AGE,
    path: "/",
  });
  return response;
}
