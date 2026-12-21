import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "HEIC to JPG Converter — Free Online, No Signup",
  description: "Convert iPhone HEIC photos to JPG free online. No software, no watermarks, no signup — works on Windows, Mac and Android. Batch convert up to 50 HEIC files.",
  keywords: ["heic to jpg", "heic to jpg converter", "convert heic to jpg online free", "heic to jpg without losing quality", "iphone heic to jpg"],
  alternates: { canonical: "https://www.rawconvert.com/heic-to-jpg" },
  openGraph: pageOpenGraph("HEIC to JPG Converter — Free Online, No Signup", "Convert iPhone HEIC photos to JPG free online. No software, no watermarks, no signup — works on Windows, Mac and Android. Batch convert up to 50 HEIC files.", "/heic-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is HEIC format and why do iPhones use it?", a: "HEIC (High Efficiency Image Container) is Apple's default photo format since iOS 11. It stores images at roughly half the file size of JPG with equal or better quality — great for storage, but not universally supported." },
  { q: "How do I convert HEIC to JPG without losing quality?", a: "Use a quality setting of 85–95%. At 90% (our default), converted JPGs are visually identical to the original HEIC but fully compatible with Windows, Android, and web uploads." },
  { q: "Can I convert multiple HEIC files at once?", a: "Yes — try our Batch HEIC to JPG tool to convert up to 50 files at once and download them all." },
  { q: "Are my photos safe?", a: "Files are processed on our servers and deleted within 1 hour. We never store, share, or view your images." },
];

export default function HeicToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "heic-to-jpg", name: "HEIC to JPG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="HEIC to JPG converter" subtitle="Convert iPhone HEIC photos to universal JPG format — free, fast, no software needed." acceptExtensions={[".heic", ".heif"]} inputFormat="heic" defaultOutputFormat="jpg" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="heic-to-jpg" />
      </div>
    </>
  );
}
