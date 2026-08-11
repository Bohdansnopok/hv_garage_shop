import type { Metadata } from "next";
import "./globals.scss";
import { CartProvider } from "@/components/cart";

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
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
