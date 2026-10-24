import { NextResponse, type NextRequest } from "next/server";
import { chainOf, startChat } from "@/src/ai/chain";
import { aiRequestSchema, buildMessages } from "@/src/ai/context";
import { AI_USAGE_COOKIE, today, usageCookie, usedToday } from "@/src/ai/usage";
import { env } from "@/src/env";

/**
 * The AI chat (FR-AI, plan §3.7). proxy.ts already rejects requests without the access cookie. The answer streams as
 * plain text; 429 = the own daily cap is reached, 503 = no provider answered (the drawer shows a short message).
 */
export async function POST(request: NextRequest) {
  const parsed = aiRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "bad request" }, { status: 400 });
  const config = env();
  const day = today();
  const used = await usedToday(request.cookies.get(AI_USAGE_COOKIE)?.value, config.ACCESS_PASSWORD, day);
  if (used >= config.AI_DAILY_LIMIT) return NextResponse.json({ error: "daily limit" }, { status: 429 });

  const chat = await startChat(chainOf(config), buildMessages(parsed.data));
  if (!chat) return NextResponse.json({ error: "no provider available" }, { status: 503 });
  const response = new NextResponse(chat.stream, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-ai-provider": chat.provider } });
  response.cookies.set(AI_USAGE_COOKIE, await usageCookie(used + 1, config.ACCESS_PASSWORD, day), { httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:", maxAge: 60 * 60 * 48, path: "/" });
  return response;
}
