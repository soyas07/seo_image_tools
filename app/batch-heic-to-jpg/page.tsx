import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Batch Convert HEIC to JPG — Convert 50 Files at Once Free",
  description: "Batch convert HEIC photos to JPG online free. Convert up to 50 iPhone photos at once, right in your browser. No uploads, no software, no watermarks.",
  keywords: ["batch convert heic to jpg", "batch heic to jpg", "convert multiple heic to jpg", "heic to jpg bulk converter"],
  alternates: { canonical: "https://rawconvert.com/batch-heic-to-jpg" },
  openGraph: pageOpenGraph("Batch Convert HEIC to JPG — Convert 50 Files at Once Free", "Batch convert HEIC photos to JPG online free. Convert up to 50 iPhone photos at once, right in your browser. No uploads, no software, no watermarks.", "/batch-heic-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "How many files can I convert at once?", a: "Up to 50 HEIC files per batch, up to 200 MB each. Photos are converted one after another in your browser, so nothing is uploaded." },
  { q: "How are the files delivered?", a: "Each file gets its own download button. When multiple files are done, a 'Download all' button appears to save them all at once." },
  { q: "Why do I have so many HEIC files?", a: "iPhones default to HEIC since iOS 11 for storage efficiency. When you transfer to Windows or share with non-Apple users, HEIC files often need converting." },
  { q: "Can I keep original file names?", a: "Yes — converted files retain the original base name with a .jpg extension. IMG_4821.heic becomes IMG_4821.jpg." },
];

export default function BatchHeicToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "batch-heic-to-jpg", name: "Batch Convert HEIC to JPG", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="Batch HEIC to JPG converter" subtitle="Convert up to 50 iPhone HEIC photos to JPG at once — download all files individually." acceptExtensions={[".heic", ".heif"]} inputFormat="heic" defaultOutputFormat="jpg" isBatch={true} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="batch-heic-to-jpg" />
      </div>
    </>
  );
}
