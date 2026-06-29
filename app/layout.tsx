import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const SITE_URL = "https://chinacar.ru";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "chinacar — доставка автомобилей из Китая под ключ",
    template: "%s — chinacar",
  },
  description:
    "Подбираем, выкупаем и доставляем автомобили из Китая. Таможня, сертификация и логистика под ключ — вы получаете готовый к учёту автомобиль с гарантией.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "chinacar",
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
