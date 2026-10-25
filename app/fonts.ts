import { Andika, JetBrains_Mono, Onest } from "next/font/google";

// Fonts are downloaded at build time and served from this site; no requests to Google at runtime.
const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-jetbrains-mono" });
// The "readable" font (Appearance menu): SIL's Andika, made for readers who struggle with letter shapes (distinct
// I/l/1, single-storey a), with Cyrillic. Not preloaded: the browser fetches it only when it is chosen.
const andika = Andika({ subsets: ["latin", "cyrillic"], weight: ["400", "700"], variable: "--font-andika", preload: false });

export const fontVariables = `${onest.variable} ${jetbrainsMono.variable} ${andika.variable}`;
