import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { siteJsonLd, OG_DEFAULTS, SITE_URL } from "@/lib/seo";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RawConvert — Free Online Image & RAW Converter",
    template: "%s | RawConvert",
  },
  description:
    "Free online RAW and image converter. Convert NEF, CR2, ARW, HEIC, AVIF, TIFF and more. No signup, no watermarks, and your files never leave your device.",
  keywords: ["raw converter", "image converter", "heic to jpg", "nef to jpg", "cr2 to jpg", "free online converter"],
  openGraph: { ...OG_DEFAULTS, url: SITE_URL },
  // No fixed title/description here: those would be shown for every page.
  // Twitter/X falls back to each page's og:title and og:description.
  twitter: {
    card: "summary_large_image",
    site: "@rawconvert",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="flex flex-col min-h-screen bg-[#FAFAFA]">
        <JsonLd data={siteJsonLd()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Cookieless page-view analytics. Turn on Web Analytics for the project in the Vercel dashboard. */}
        <Analytics />
      </body>
    </html>
  );
}
