import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CLearn",
  description: "C for embedded and defense tech, from zero to middle level",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
