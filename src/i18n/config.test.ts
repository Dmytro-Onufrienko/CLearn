import { expect, test } from "vitest";
import { hasLocale, splitLocale } from "./config";

test.each([
  ["/", undefined, "/"],
  ["/uk", "uk", "/"],
  ["/en/", "en", "/"],
  ["/en/levels/1", "en", "/levels/1"],
  ["/english/x", undefined, "/english/x"],
  ["/levels/uk", undefined, "/levels/uk"],
])("splitLocale(%j)", (path, locale, rest) => {
  expect(splitLocale(path)).toEqual([locale, rest]);
});

test("hasLocale accepts only supported locales", () => {
  expect(hasLocale("uk")).toBe(true);
  expect(hasLocale("en")).toBe(true);
  expect(hasLocale("de")).toBe(false);
  expect(hasLocale(undefined)).toBe(false);
});
