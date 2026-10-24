/**
 * The own daily cap on AI requests (FR-AI-5). There is no database: the count of the day lives in a cookie signed
 * with the access password, so it cannot be raised by editing it. One user, one browser: clearing cookies resets it,
 * which is acceptable for a private site (the providers' own limits still stand behind it).
 */
import { hmacHex } from "@/src/access";

export const AI_USAGE_COOKIE = "clearn_ai";

export const today = (now = new Date()) => now.toISOString().slice(0, 10);

/** Requests already made today, 0 for a missing, forged or yesterday's cookie. */
export async function usedToday(cookie: string | undefined, secret: string, day: string): Promise<number> {
  const [date, count, mac] = (cookie ?? "").split(".");
  if (date !== day || !count || !/^\d+$/.test(count)) return 0;
  return mac === (await hmacHex(secret, `ai-usage:${date}:${count}`)) ? Number(count) : 0;
}

export async function usageCookie(count: number, secret: string, day: string): Promise<string> {
  return `${day}.${count}.${await hmacHex(secret, `ai-usage:${day}:${count}`)}`;
}
