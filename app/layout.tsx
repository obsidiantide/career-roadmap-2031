import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Из Spring Boot в ML-инженеры: роадмап 2027–2031",
  description:
    "Пятилетний карьерный план: от преподавателя Full Stack к Senior ML-инженеру. Ресурсы из Learn Anything.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
