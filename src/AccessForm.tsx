"use client";

import { useSearchParams } from "next/navigation";
import type { Locale } from "./i18n/config";
import type { Dictionary } from "./i18n/dictionary";

/** FR-ACC-1/2: the password form; `error` and `next` come from the URL. */
export function AccessForm({ locale, t }: { locale: Locale; t: Dictionary["access"] }) {
  const params = useSearchParams();
  return (
    <form method="post" action="/api/access" className="mt-6 space-y-3">
      <input type="hidden" name="lang" value={locale} />
      <input type="hidden" name="next" value={params.get("next") ?? `/${locale}`} />
      <label className="block text-sm text-text-muted">
        {t.password}
        <input type="password" name="password" required autoFocus autoComplete="current-password" className="mt-1 block w-full rounded border border-border-control bg-surface px-3 py-2 text-text" />
      </label>
      {params.get("error") && (
        <p role="alert" className="text-sm text-verdict-wa">
          {t.wrong}
        </p>
      )}
      <button type="submit" className="rounded bg-accent px-4 py-2 font-semibold text-accent-text">
        {t.enter}
      </button>
    </form>
  );
}
