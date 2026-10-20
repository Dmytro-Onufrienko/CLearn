import { NextRequest } from "next/server";
import { describe, expect, test } from "vitest";
import { proxy } from "./proxy";

const request = (path: string, cookie?: string) =>
  new NextRequest(new URL(path, "https://clearn.test"), { headers: cookie ? { cookie } : {} });

describe("locale routing", () => {
  test.each([
    ["/", undefined, "/uk"],
    ["/levels/1?tab=tasks", undefined, "/uk/levels/1?tab=tasks"],
    ["/", "locale=en", "/en"],
    ["/levels/1", "locale=en", "/en/levels/1"],
    ["/", "locale=de", "/uk"],
  ])("%s with cookie %s redirects to %s", (path, cookie, target) => {
    const response = proxy(request(path, cookie));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(`https://clearn.test${target}`);
  });

  // A prefetch of /en from a /uk page must not switch the saved language.
  test.each([
    ["/en/levels/1", undefined],
    ["/en", "locale=uk"],
    ["/uk", "locale=en"],
  ])("%s (cookie %s) passes through and never writes the cookie", (path, cookie) => {
    const response = proxy(request(path, cookie));
    expect(response.headers.get("x-middleware-next")).toBe("1");
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  test.each(["/api", "/api/auth/callback"])("%s is not redirected to a locale", (path) => {
    expect(proxy(request(path)).headers.get("x-middleware-next")).toBe("1");
  });

  test("/apiary is a page path, not an API route", () => {
    expect(proxy(request("/apiary")).headers.get("location")).toBe("https://clearn.test/uk/apiary");
  });
});
