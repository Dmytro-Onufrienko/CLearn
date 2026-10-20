import type { Metadata } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import "./globals.css";

// Fonts are downloaded at build time and served from this site; no requests to Google at runtime.
const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "CLearn",
  description: "C for embedded and defense tech, from zero to middle level",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={`${onest.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
