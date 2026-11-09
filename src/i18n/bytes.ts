import type { Locale } from "./config";

const UNITS: Record<Locale, readonly string[]> = { uk: ["Б", "КБ", "МБ", "ГБ"], en: ["B", "KB", "MB", "GB"] };

/**
 * A byte count in the largest unit that keeps it ≥ 1 (binary: 1 KB = 1024 B). Bytes are shown whole, larger units
 * with up to 2 significant decimals ("48 B", "1.5 KB", "12.25 MB"), so a small measurement never reads as "0.00 MB".
 */
export function formatBytes(bytes: number, locale: Locale): string {
  const units = UNITS[locale];
  let value = Math.max(0, bytes);
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  const number = unit === 0 ? Math.round(value) : Math.round(value * 100) / 100;
  return `${number.toLocaleString(locale === "uk" ? "uk-UA" : "en-US", { maximumFractionDigits: 2 })} ${units[unit]}`;
}
