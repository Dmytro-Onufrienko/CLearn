import { NextResponse, type NextRequest } from "next/server";
import { breakerOpen, chainOf, startChat } from "@/src/ai/chain";
import { env } from "@/src/env";

/**
 * Provider health (NFR-6): /api/ai/health lists the chain with configured keys and breaker state;
 * /api/ai/health?probe=1 also sends a one-word request to every configured provider (uses a little free quota).
 */
export async function GET(request: NextRequest) {
  const probe = request.nextUrl.searchParams.get("probe") === "1";
  const providers = await Promise.all(
    chainOf(env()).map(async (p) => {
      const status = { provider: p.name, model: p.model, configured: Boolean(p.apiKey), skippedAfterFailures: breakerOpen(p) };
      if (!probe || !p.apiKey) return status;
      const started = Date.now();
      const chat = await startChat([p], [{ role: "user", content: "Reply with one word: ok" }], { maxTokens: 16 });
      await chat?.stream.cancel();
      return { ...status, answered: chat !== null, ms: Date.now() - started };
    }),
  );
  return NextResponse.json({ providers }, { headers: { "cache-control": "no-store" } });
}
