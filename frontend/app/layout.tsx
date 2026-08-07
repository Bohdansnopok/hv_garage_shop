import type { Metadata } from "next";
import "./globals.scss";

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
      <body>{children}</body>
    </html>
  );
}
