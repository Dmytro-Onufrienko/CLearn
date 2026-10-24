import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/ai/route";
import { resetBreaker } from "./chain";
import { AI_USAGE_COOKIE, today, usageCookie, usedToday } from "./usage";

const PASSWORD = "correct horse battery";
const ask = (cookie?: string, body: unknown = { locale: "en", page: { kind: "lesson", title: "T", text: "x" }, history: [], question: "hi" }) =>
  POST(new NextRequest("https://clearn.test/api/ai", { method: "POST", body: JSON.stringify(body), headers: cookie ? { cookie: `${AI_USAGE_COOKIE}=${cookie}` } : {} }));
const sse = 'data: {"choices":[{"delta":{"content":"Hint"}}]}\n\ndata: [DONE]\n\n';

beforeEach(() => {
  vi.stubEnv("ACCESS_PASSWORD", PASSWORD);
  vi.stubEnv("AI_CHAIN", "groq:m1,openrouter:m2");
  vi.stubEnv("GROQ_API_KEY", "g");
  vi.stubEnv("OPENROUTER_API_KEY", "o");
  vi.stubEnv("AI_DAILY_LIMIT", "2");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  resetBreaker();
});

describe("POST /api/ai", () => {
  it("streams the answer from the next provider when the first is rate-limited, and counts the request", async () => {
    const fetch = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async (url) => (url.includes("groq") ? new Response("", { status: 429 }) : new Response(sse)));
    vi.stubGlobal("fetch", fetch);
    const response = await ask();
    expect(response.status).toBe(200);
    expect(response.headers.get("x-ai-provider")).toBe("openrouter:m2");
    expect(await response.text()).toBe("Hint");
    const cookie = response.cookies.get(AI_USAGE_COOKIE)!.value;
    expect(await usedToday(cookie, PASSWORD, today())).toBe(1);
    const sent = JSON.parse(fetch.mock.calls[1]![1]!.body as string) as { messages: { role: string }[]; stream: boolean };
    expect(sent.stream).toBe(true);
    expect(sent.messages[0]!.role).toBe("system");
  });

  it("refuses at the daily limit without calling a provider", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const response = await ask(await usageCookie(2, PASSWORD, today()));
    expect(response.status).toBe(429);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("ignores a forged or yesterday's counter", async () => {
    expect(await usedToday(`${today()}.0.forged`, PASSWORD, today())).toBe(0);
    expect(await usedToday(await usageCookie(5, PASSWORD, "2000-01-01"), PASSWORD, today())).toBe(0);
  });

  it("answers 503 when no provider is available", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 500 })));
    expect((await ask()).status).toBe(503);
  });

  it("answers 503 without keys and 400 for a malformed request", async () => {
    vi.stubEnv("GROQ_API_KEY", "");
    vi.stubEnv("OPENROUTER_API_KEY", "");
    expect((await ask()).status).toBe(503);
    expect((await ask(undefined, { question: "" })).status).toBe(400);
  });
});
