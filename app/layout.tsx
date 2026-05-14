import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rawconvert.com"),
  title: {
    default: "RawConvert — Free Online Image & RAW Converter",
    template: "%s | RawConvert",
  },
  description:
    "Free online image converter. Convert HEIC, NEF, CR2, ARW, AVIF, TIFF and more. No signup, no watermarks — files deleted instantly.",
  keywords: ["raw converter", "image converter", "heic to jpg", "nef to jpg", "cr2 to jpg", "free online converter"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rawconvert.com",
    siteName: "RawConvert",
  },
  twitter: {
    card: "summary",
    site: "@rawconvert",
    title: "RawConvert — Free Online Image & RAW Converter",
    description: "Convert HEIC, NEF, CR2, ARW, AVIF, TIFF and more. Free, no signup.",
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
