import type { Metadata } from "next";
import ImageToBase64Tool from "@/components/ImageToBase64Tool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Image to Base64 Converter — Free Online Developer Tool",
  description: "Convert any image to Base64 data URI online free. Get HTML img tag, CSS background-image, and raw Base64 string. Processed in-browser — nothing uploaded.",
  keywords: ["image to base64", "image to base64 converter", "convert image to base64 online", "base64 encode image", "image data uri"],
  alternates: { canonical: "https://www.rawconvert.com/image-to-base64" },
  openGraph: pageOpenGraph("Image to Base64 Converter — Free Online Developer Tool", "Convert any image to Base64 data URI online free. Get HTML img tag, CSS background-image, and raw Base64 string. Processed in-browser — nothing uploaded.", "/image-to-base64"),
};

const FAQ_ITEMS = [
  { q: "What is Base64 image encoding?", a: "Base64 encoding converts binary image data into a text string that can be embedded directly in HTML, CSS, or JSON. The browser decodes it back to an image at render time." },
  { q: "When should I use Base64 images?", a: "Base64 is best for small images (icons, logos under ~10 KB) in email templates, CSS sprites, or React components where avoiding an extra HTTP request matters." },
  { q: "Are large images suitable for Base64?", a: "Not usually. Base64 increases file size by ~33% and prevents browser caching. For images over 10 KB, a regular URL is more efficient." },
  { q: "Is my file uploaded to a server?", a: "No — encoding happens entirely in your browser using the FileReader API. Your file never leaves your device." },
];

export default function ImageToBase64Page() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "image-to-base64", name: "Image to Base64 Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ImageToBase64Tool />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <AdSlot slot="rectangle" className="my-6" />
        <RelatedTools currentSlug="image-to-base64" />
      </div>
    </>
  );
}
