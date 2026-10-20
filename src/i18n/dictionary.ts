import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import { en } from "./en";
import { uk } from "./uk";

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** Shape of every dictionary; Ukrainian is the source, so a key missing in English fails typecheck. */
export type Dictionary = Widen<typeof uk>;

const dictionaries: Record<Locale, Dictionary> = { uk, en };

/** Current locale from the root `[lang]` segment (Server Components only). */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()];
}
