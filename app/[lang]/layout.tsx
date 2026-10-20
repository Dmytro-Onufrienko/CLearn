import type { Metadata } from "next";
import { locales } from "@/src/i18n/config";
import { getDictionary, getLocale } from "@/src/i18n/dictionary";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: "CLearn", description: t.meta.description };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await getLocale()} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
