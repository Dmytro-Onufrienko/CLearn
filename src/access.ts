/**
 * Access to the site (FR-ACC, plan §3.6): one password from env ACCESS_PASSWORD. The access cookie holds
 * HMAC-SHA256(password, "clearn-access-v1"): nothing is stored on the server, and changing the password signs out
 * every browser. Web Crypto only, so proxy.ts and route handlers share it.
 */
export const ACCESS_COOKIE = "clearn_access";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 365;

export async function accessToken(password: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("clearn-access-v1"));
  return Array.from(new Uint8Array(mac), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Constant-time comparison of the cookie with the expected token. */
export async function hasAccess(cookie: string | undefined, password: string): Promise<boolean> {
  const expected = await accessToken(password);
  if (!cookie || cookie.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= cookie.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

/** Only same-site paths are allowed as the page to return to after entering the password. */
export const safeNext = (next: unknown, fallback: string) => (typeof next === "string" && /^\/(?!\/)[^\s\\]*$/.test(next) ? next : fallback);
