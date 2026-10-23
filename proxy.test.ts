import { NextRequest } from "next/server";
import { beforeAll, describe, expect, test } from "vitest";
import { ACCESS_COOKIE, accessToken, safeNext } from "./src/access";
import { proxy } from "./proxy";

const PASSWORD = "correct horse battery";
let access = "";
beforeAll(async () => {
  process.env.ACCESS_PASSWORD = PASSWORD;
  access = `${ACCESS_COOKIE}=${await accessToken(PASSWORD)}`;
});

const request = (path: string, ...cookies: (string | undefined)[]) => {
  const cookie = cookies.filter(Boolean).join("; ");
  return new NextRequest(new URL(path, "https://clearn.test"), { headers: cookie ? { cookie } : {} });
};

describe("locale routing (with access)", () => {
  test.each([
    ["/", undefined, "/uk"],
    ["/levels/1?tab=tasks", undefined, "/uk/levels/1?tab=tasks"],
    ["/", "locale=en", "/en"],
    ["/levels/1", "locale=en", "/en/levels/1"],
    ["/", "locale=de", "/uk"],
  ])("%s with cookie %s redirects to %s", async (path, cookie, target) => {
    const response = await proxy(request(path, cookie, access));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(`https://clearn.test${target}`);
  });

  // A prefetch of /en from a /uk page must not switch the saved language.
  test.each([
    ["/en/levels/1", undefined],
    ["/en", "locale=uk"],
    ["/uk", "locale=en"],
  ])("%s (cookie %s) passes through and never writes the cookie", async (path, cookie) => {
    const response = await proxy(request(path, cookie, access));
    expect(response.headers.get("x-middleware-next")).toBe("1");
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  test.each(["/api", "/api/ai"])("%s is not redirected to a locale", async (path) => {
    expect((await proxy(request(path, access))).headers.get("x-middleware-next")).toBe("1");
  });

  test("/apiary is a page path, not an API route", async () => {
    expect((await proxy(request("/apiary", access))).headers.get("location")).toBe("https://clearn.test/uk/apiary");
  });
});

describe("access password", () => {
  test("pages without the cookie go to the password page, remembering where to return", async () => {
    const response = await proxy(request("/en/learn/a/b/c?x=1", "locale=uk"));
    expect(response.headers.get("location")).toBe("https://clearn.test/en/access?next=%2Fen%2Flearn%2Fa%2Fb%2Fc%3Fx%3D1");
  });

  test("a cookie made with another password does not open the site", async () => {
    const response = await proxy(request("/uk", `${ACCESS_COOKIE}=${await accessToken("another password")}`));
    expect(response.headers.get("location")).toMatch(/\/uk\/access\?next=/);
  });

  test("API routes answer 401 without the cookie; the password page and its handler are open", async () => {
    expect((await proxy(request("/api/ai"))).status).toBe(401);
    expect((await proxy(request("/uk/access"))).headers.get("x-middleware-next")).toBe("1");
    expect((await proxy(request("/api/access"))).headers.get("x-middleware-next")).toBe("1");
  });

  test("only same-site paths are accepted as the page to return to", () => {
    expect(["/uk/learn", "//evil.test", "https://evil.test", "/\\evil", null].map((n) => safeNext(n, "/uk"))).toEqual(["/uk/learn", "/uk", "/uk", "/uk", "/uk"]);
  });
});
