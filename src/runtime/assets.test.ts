import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { RUNTIME_ASSETS } from "./assets";

const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
const assets = Object.values(RUNTIME_ASSETS);

test.each(assets.filter((a) => "package" in a))("$package is pinned to exactly $version in package.json", (asset) => {
  expect(pkg.dependencies[asset.package]).toBe(asset.version);
});

test.each(assets.filter((a) => "archive" in a))("archive $version: https URL naming its version, sha256 pinned", (asset) => {
  expect(asset.archive).toMatch(/^https:\/\/github\.com\/[^/]+\/clearn-assets\/releases\/download\//);
  expect(asset.archive).toContain(asset.version);
  expect(asset.sha256).toMatch(/^[0-9a-f]{64}$/);
});

test("the Linux image was saved by the installed v86", () => {
  expect(pkg.dependencies.v86).toBe(RUNTIME_ASSETS.linux.v86);
});
