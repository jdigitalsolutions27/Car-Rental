import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";

import { LayoutShell } from "@/components/layout/layout-shell";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://roadgo-rentals-demo.local"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  },
  title: {
    default: "RoadGo Rentals | Premium Car & Motorcycle Rentals",
    template: "%s | RoadGo Rentals"
  },
  description:
    "Premium car and motorcycle rentals in Tacloban and nearby areas. Clean units, transparent pricing, and 24/7 booking support.",
  keywords: ["car rental", "motorcycle rental", "Tacloban", "RoadGo Rentals", "fleet booking"],
  openGraph: {
    title: "RoadGo Rentals",
    description: "Premium car and motorcycle rentals with transparent pricing and fast approval.",
    url: "https://roadgo-rentals-demo.local",
    siteName: "RoadGo Rentals",
    locale: "en_PH",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfair.variable} font-sans`}>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
