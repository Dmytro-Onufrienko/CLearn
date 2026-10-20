import { expect, test } from "vitest";
import { themeBootScript } from "./theme";

/** Runs the boot script against a fake document and storage, returns the resulting data-theme. */
function boot(stored: string | null | Error): string | undefined {
  const dataset: Record<string, string> = {};
  const localStorage = {
    getItem: () => {
      if (stored instanceof Error) throw stored;
      return stored;
    },
  };
  new Function("document", "localStorage", themeBootScript)({ documentElement: { dataset } }, localStorage);
  return dataset.theme;
}

test.each([
  ["light", "light"],
  [null, undefined],
  ['light"><script>', undefined],
])("stored %j gives data-theme %j", (stored, expected) => {
  expect(boot(stored)).toBe(expected);
});

test("blocked storage keeps the dark default instead of throwing", () => {
  expect(boot(new Error("SecurityError"))).toBeUndefined();
});
