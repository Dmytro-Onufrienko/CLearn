import type { EnvProblem } from "./env";

const TITLE = "Потрібно заповнити налаштування / Setup required";

const TEXT = {
  uk: {
    heading: "Українською",
    intro: "На Vercel не задані або задані неправильно такі змінні середовища. Інструкція: docs/setup.md. Після змін зробіть Redeploy.",
    missing: "не задана",
    invalid: "неправильне значення",
  },
  en: {
    heading: "English",
    intro: "These environment variables are missing or invalid on Vercel. See docs/setup.md. Redeploy after changing them.",
    missing: "missing",
    invalid: "invalid value",
  },
} as const;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Plain HTML instead of React: proxy.ts cannot render components, and the page must not depend on app code that may need the missing variables.
export function setupRequiredHtml(problems: EnvProblem[]): string {
  const sections = (["uk", "en"] as const).map((lang) => {
    const t = TEXT[lang];
    const items = problems
      .map((p) => {
        const reason = t[p.reason] + (p.issue ? `: ${p.issue}` : "");
        return `<li><code>${escape(p.name)}</code> (${escape(reason)}): ${escape(p.description[lang])}</li>`;
      })
      .join("");
    return `<section lang="${lang}"><h2>${t.heading}</h2><p>${escape(t.intro)}</p><ul>${items}</ul></section>`;
  });
  return `<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${TITLE}</title></head><body><main><h1>${TITLE}</h1>${sections.join("")}</main></body></html>`;
}

/**
 * Lists problems by variable name only; values are never rendered because they may be secrets.
 * 503 so health checks and uptime probes see a misconfigured deployment as unhealthy.
 */
export function setupRequiredResponse(problems: EnvProblem[]): Response {
  return new Response(setupRequiredHtml(problems), {
    status: 503,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}
