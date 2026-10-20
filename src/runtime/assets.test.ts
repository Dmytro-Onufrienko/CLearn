import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { RUNTIME_ASSETS } from "./assets";

const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));

test.each(Object.values(RUNTIME_ASSETS))("$package is pinned to exactly $version in package.json", (asset) => {
  expect(pkg.dependencies[asset.package]).toBe(asset.version);
});

