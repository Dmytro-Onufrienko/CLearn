import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

/** All `--name: value;` declarations of a selector block; fails on anything that is not #rrggbb. */
function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0 || css.indexOf(`${selector} {`, start + 1) >= 0) throw new Error(`expected exactly one "${selector} {" block`);
  const body = css.slice(start, css.indexOf("}", start));
  const tokens: Record<string, string> = {};
  for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    if (!/^#[0-9a-f]{6}$/i.test(value!.trim())) throw new Error(`--${name} in ${selector} must be #rrggbb, got "${value}"`);
    tokens[name!] = value!.trim();
  }
  return tokens;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

const TEXT = 4.5; // WCAG AA, normal text
const UI = 3; // WCAG AA, non-text UI (focus ring, control boundaries)

const backgrounds = ["bg", "surface", "surface-raised"];
const textColors = ["text", "text-muted", "accent", "verdict-ac", "verdict-wa", "verdict-ce", "verdict-re", "verdict-limit"];
const uiColors = ["accent", "border-control"];
const exempt = { border: "decorative dividers", "accent-text": "checked against accent only" };
const covered = new Set([...backgrounds, ...textColors, ...uiColors, ...Object.keys(exempt)]);

describe.each([
  [":root", "dark"],
  ['[data-theme="light"]', "light"],
  ['[data-theme="evening"]', "evening"],
])("%s (%s theme)", (selector) => {
  const t = block(selector);

  test("every color token is covered by a contrast rule", () => {
    expect(Object.keys(t).filter((name) => !covered.has(name))).toEqual([]);
    expect([...covered].filter((name) => !(name in t))).toEqual([]);
  });

  test.each(textColors.flatMap((fg) => backgrounds.map((bg) => [fg, bg])))("%s on %s ≥ 4.5:1", (fg, bg) => {
    expect(contrast(t[fg]!, t[bg]!)).toBeGreaterThanOrEqual(TEXT);
  });

  test("accent-text on accent ≥ 4.5:1", () => {
    expect(contrast(t["accent-text"]!, t.accent!)).toBeGreaterThanOrEqual(TEXT);
  });

  test.each(uiColors.flatMap((fg) => backgrounds.map((bg) => [fg, bg])))("%s against %s ≥ 3:1", (fg, bg) => {
    expect(contrast(t[fg]!, t[bg]!)).toBeGreaterThanOrEqual(UI);
  });
});

test("contrast() matches known WCAG values", () => {
  expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
  expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
});
