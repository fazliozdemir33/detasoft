import type { Metadata } from "next";
import { Syne, Outfit, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import RootLayoutClient from "@/components/RootLayoutClient";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export async function generateMetadata(): Promise<Metadata> {
  let settings = null;
  try {
    if (prisma && (prisma as any).settings) {
      settings = await (prisma as any).settings.findUnique({
        where: { id: 'site-settings' }
      });
    }
  } catch (e) {
    console.error("Metadata fetch error:", e);
  }

  return {
    title: settings?.siteTitle || "DetaSoft | Dijital Evrim Stüdyosu",
    description: settings?.siteDescription || "Dijital dünyada iz bırakan projeler üretiyoruz.",
    metadataBase: new URL('https://detasoft.com.tr'),
    authors: [{ name: 'DetaSoft', url: 'https://detasoft.com.tr' }],
    creator: 'DetaSoft',
    robots: {
      index: true,
      follow: true,
    },
    other: {
      publisher: 'DetaSoft',
      author: 'DetaSoft',
    },
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png" },
      ],
      shortcut: "/favicon.png",
      apple: "/favicon.png",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let settings = null;
  try {
    if (prisma && (prisma as any).settings) {
      settings = await (prisma as any).settings.findUnique({
        where: { id: 'site-settings' }
      });
    }
  } catch (e) {
    console.error("Layout fetch error:", e);
  }

  return (
    <html lang="tr" className="scroll-smooth">
      <RootLayoutClient 
        syne={syne.variable} 
        outfit={outfit.variable}
        bodoni={bodoni.variable}
        settings={settings}
      >
        {children}
      </RootLayoutClient>
    </html>
  );
}
