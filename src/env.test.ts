import { describe, expect, test } from "vitest";
import { z } from "zod";
import { checkEnv, env, ENV_SPEC, EnvError, type EnvVarSpec } from "./env";

const desc = { uk: "опис", en: "description" };
const spec: Record<string, EnvVarSpec> = {
  DATABASE_URL: { schema: z.url(), description: desc },
  AI_DAILY_LIMIT: { schema: z.coerce.number().int().positive().default(100), description: desc },
};

describe("checkEnv", () => {
  test("passes and returns parsed values when everything is valid", () => {
    const result = checkEnv({ DATABASE_URL: "postgres://u:p@host/db", AI_DAILY_LIMIT: "50" }, spec);
    expect(result).toEqual({ ok: true, values: { DATABASE_URL: "postgres://u:p@host/db", AI_DAILY_LIMIT: 50 } });
  });

  test("applies schema defaults for absent optional variables", () => {
    const result = checkEnv({ DATABASE_URL: "postgres://h/db" }, spec);
    expect(result.ok && result.values.AI_DAILY_LIMIT).toBe(100);
  });

  test("reports a missing variable", () => {
    const result = checkEnv({}, spec);
    expect(result).toEqual({ ok: false, problems: [{ name: "DATABASE_URL", reason: "missing", description: desc }] });
  });

  test.each(["", "   ", "\n"])("treats %j as missing", (value) => {
    const result = checkEnv({ DATABASE_URL: value }, spec);
    expect(!result.ok && result.problems[0]?.reason).toBe("missing");
  });

  test("reports an invalid variable with the issue code but without its value", () => {
    const result = checkEnv({ DATABASE_URL: "not a url", AI_DAILY_LIMIT: "-1" }, spec);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.problems.map((p) => [p.name, p.reason, p.issue])).toEqual([
      ["DATABASE_URL", "invalid", "invalid_format"],
      ["AI_DAILY_LIMIT", "invalid", "too_small"],
    ]);
    expect(JSON.stringify(result)).not.toContain("not a url");
  });

  // Delete this test once Gate 4 adds the first required variable to ENV_SPEC.
  test("the access password is required and must be at least 12 characters", () => {
    expect(checkEnv({}, ENV_SPEC)).toMatchObject({ ok: false, problems: [{ name: "ACCESS_PASSWORD", reason: "missing" }] });
    expect(checkEnv({ ACCESS_PASSWORD: "short" }, ENV_SPEC)).toMatchObject({ ok: false, problems: [{ name: "ACCESS_PASSWORD", reason: "invalid" }] });
    expect(checkEnv({ ACCESS_PASSWORD: "long enough phrase" }, ENV_SPEC).ok).toBe(true);
  });
});

describe("EnvError", () => {
  test("names variables and reasons, never values", () => {
    const result = checkEnv({ DATABASE_URL: "secret-value" }, spec);
    if (result.ok) throw new Error("expected problems");
    const error = new EnvError(result.problems);
    expect(error.message).toBe("Invalid environment: DATABASE_URL (invalid)");
    expect(error.message).not.toContain("secret-value");
  });

  test("env() throws EnvError when a variable is missing, and returns values otherwise", () => {
    const saved = process.env.ACCESS_PASSWORD;
    delete process.env.ACCESS_PASSWORD;
    expect(() => env()).toThrow(EnvError);
    process.env.ACCESS_PASSWORD = "long enough phrase";
    expect(env()).toMatchObject({ ACCESS_PASSWORD: "long enough phrase", AI_DAILY_LIMIT: 100 });
    if (saved === undefined) delete process.env.ACCESS_PASSWORD;
    else process.env.ACCESS_PASSWORD = saved;
  });
});
