import { JetBrains_Mono, Onest } from "next/font/google";

// Fonts are downloaded at build time and served from this site; no requests to Google at runtime.
const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-jetbrains-mono" });

export const fontVariables = `${onest.variable} ${jetbrainsMono.variable}`;
