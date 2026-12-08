import type { Metadata } from "next";
import { Baloo_2, Nunito, Poppins } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  weight: ["700"],
  subsets: ["latin", "latin-ext"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
});

/** Baloo 2 və Poppins-də kiril hərfi yoxdur: RU mətnini Nunito çəkir */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["cyrillic", "cyrillic-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Duyum — Uşaq inkişaf mərkəzi, Bakı",
    template: "%s · Duyum",
  },
  description:
    "Duyum: uşaqların nitq, emosional, sosial və hərəkət inkişafı üçün Bakıda oyunla işləyən, lisenziyalı mütəxəssislərdən ibarət mərkəz.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${baloo.variable} ${poppins.variable} ${nunito.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
