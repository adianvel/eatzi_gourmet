import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const nav = Noto_Serif({
  variable: "--font-nav",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Eatzi Gourmet",
  description: "Refined gourmet dining and chef-prepared plates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${nav.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
