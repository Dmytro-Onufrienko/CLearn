import "server-only";
import { z } from "zod";

export type EnvVarSpec = {
  schema: z.ZodType;
  /** Shown on the setup page: what the variable is and where to get it. */
  description: { uk: string; en: string };
};

/**
 * Every environment variable the app reads. Each feature adds its variables here
 * in the task that introduces it (access password in Gate 4, AI keys in Gate 5),
 * together with the matching section of docs/setup.md.
 */
export const ENV_SPEC = {
  // 🔑 KEY: the password that opens the site (docs/setup.md, "Пароль доступу").
  ACCESS_PASSWORD: {
    schema: z.string().min(12),
    description: {
      uk: "Пароль для входу на сайт: будь-яка фраза від 12 символів. Вкажи її у Vercel → Settings → Environment Variables.",
      en: "The password that opens the site: any phrase of at least 12 characters. Set it in Vercel → Settings → Environment Variables.",
    },
  },
  // 🔑 KEY: AI chat providers (docs/setup.md, "AI-чат"). All optional: without them the chat says it is unavailable.
  GEMINI_API_KEY: {
    schema: z.string().min(1).optional(),
    description: { uk: "Ключ Gemini: aistudio.google.com → Get API key.", en: "Gemini key: aistudio.google.com → Get API key." },
  },
  GROQ_API_KEY: {
    schema: z.string().min(1).optional(),
    description: { uk: "Ключ Groq: console.groq.com → API Keys.", en: "Groq key: console.groq.com → API Keys." },
  },
  CLOUDFLARE_ACCOUNT_ID: {
    schema: z.string().min(1).optional(),
    description: { uk: "Cloudflare: ідентифікатор акаунта (dash.cloudflare.com → Workers AI).", en: "Cloudflare: the account id (dash.cloudflare.com → Workers AI)." },
  },
  CLOUDFLARE_API_TOKEN: {
    schema: z.string().min(1).optional(),
    description: { uk: "Cloudflare: токен з правом Workers AI.", en: "Cloudflare: a token with the Workers AI permission." },
  },
  OPENROUTER_API_KEY: {
    schema: z.string().min(1).optional(),
    description: { uk: "Ключ OpenRouter: openrouter.ai → Keys.", en: "OpenRouter key: openrouter.ai → Keys." },
  },
  AI_CHAIN: {
    schema: z.string().regex(/^\s*[a-z]+:[^,\s]+(\s*,\s*[a-z]+:[^,\s]+)*\s*$/).optional(),
    description: {
      uk: "Необов'язково: порядок провайдерів і моделей, «провайдер:модель» через кому.",
      en: "Optional: the order of providers and models, \"provider:model\" separated by commas.",
    },
  },
  AI_DAILY_LIMIT: {
    schema: z.coerce.number().int().positive().default(100),
    description: { uk: "Необов'язково: скільки запитів до AI на день (за замовчуванням 100).", en: "Optional: AI requests per day (100 by default)." },
  },
} satisfies Record<string, EnvVarSpec>;

export type Env = { [K in keyof typeof ENV_SPEC]: z.output<(typeof ENV_SPEC)[K]["schema"]> };

export type EnvProblem = {
  name: string;
  reason: "missing" | "invalid";
  /** Zod issue code, e.g. "invalid_format"; never the value itself, which may be a secret. */
  issue?: string;
  description: EnvVarSpec["description"];
};

export type EnvCheck = { ok: true; values: Record<string, unknown> } | { ok: false; problems: EnvProblem[] };

export function checkEnv(
  source: Record<string, string | undefined> = process.env,
  spec: Record<string, EnvVarSpec> = ENV_SPEC,
): EnvCheck {
  const values: Record<string, unknown> = {};
  const problems: EnvProblem[] = [];
  for (const [name, { schema, description }] of Object.entries(spec)) {
    const raw = source[name];
    const value = raw?.trim() === "" ? undefined : raw;
    const parsed = schema.safeParse(value);
    if (parsed.success) values[name] = parsed.data;
    else if (value === undefined) problems.push({ name, reason: "missing", description });
    else problems.push({ name, reason: "invalid", issue: parsed.error.issues[0]?.code, description });
  }
  return problems.length ? { ok: false, problems } : { ok: true, values };
}

export class EnvError extends Error {
  constructor(readonly problems: EnvProblem[]) {
    super(`Invalid environment: ${problems.map((p) => `${p.name} (${p.reason})`).join(", ")}`);
    this.name = "EnvError";
  }
}

/**
 * Validated environment for server code that runs per request (route handlers, dynamic pages).
 * Do not call it from statically rendered code: the setup check runs in proxy.ts at request time,
 * not at build time.
 */
export function env(): Env {
  const result = checkEnv();
  if (!result.ok) throw new EnvError(result.problems);
  return result.values as Env;
}
