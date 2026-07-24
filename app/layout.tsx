import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.scss";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "HV Garage Shop — все для вашого авто",
  description:
    "Автозвук, мультимедіа, автосвітло, камери та паркувальні системи.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className="dark">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
