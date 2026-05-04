import type { Metadata } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";

import { CatalogHydrator } from "@/components/catalog/CatalogHydrator";
import { Toaster } from "@/components/ui/toaster";
import { loadCatalogForLayout } from "@/lib/supabase/catalog.server";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-fraunces-next",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter-next",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-caveat-next",
  display: "swap",
});

export const metadata: Metadata = {
  title: "C4T Hub",
  description:
    "Premium Notion study templates for Hong Kong CityU College of Business students.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const catalog = await loadCatalogForLayout();

  return (
    <html
      lang="zh-HK"
      className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <CatalogHydrator catalog={catalog} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
