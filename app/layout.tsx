import type { Metadata } from "next";
import { Oswald, Unbounded } from "next/font/google";
import "./globals.css";

const body = Oswald({ subsets: ["cyrillic", "latin"], variable: "--font-body" });
const display = Unbounded({ subsets: ["cyrillic", "latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "V Rohy — бар у Тернополі",
  description: "Інтерактивне меню коктейлів у пронумерованих пляшках.",
  applicationName: "V Rohy Bar",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
