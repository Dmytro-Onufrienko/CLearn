import { expect, test } from "vitest";
import { themeBootScript } from "./theme";

/** Runs the boot script against a fake document and storage, returns the resulting data-* attributes. */
function boot(stored: Record<string, string> | Error): Record<string, string> {
  const dataset: Record<string, string> = {};
  const localStorage = {
    getItem: (key: string) => {
      if (stored instanceof Error) throw stored;
      return stored[key] ?? null;
    },
  };
  new Function("document", "localStorage", themeBootScript)({ documentElement: { dataset } }, localStorage);
  return dataset;
}

test("saved choices become attributes", () => {
  expect(boot({ theme: "evening", font: "readable", size: "l", spacing: "wide" })).toEqual({ theme: "evening", font: "readable", size: "l", spacing: "wide" });
  expect(boot({ theme: "light" })).toEqual({ theme: "light" });
});

test("defaults and unknown values add no attribute", () => {
  expect(boot({})).toEqual({});
  expect(boot({ theme: "dark", size: "m", font: "standard", spacing: "normal" })).toEqual({});
  expect(boot({ theme: 'light"><script>', size: "xxl" })).toEqual({});
});

test("blocked storage keeps the defaults instead of throwing", () => {
  expect(boot(new Error("SecurityError"))).toEqual({});
});
