import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "NEF to JPG Converter — Free Nikon RAW Converter Online",
  description: "Convert Nikon NEF RAW photos to JPG, PNG or WebP free online. No Lightroom or Photoshop needed, no signup. Converted in your browser — nothing is uploaded.",
  keywords: ["nef to jpg", "nef to jpg online converter", "nikon raw to jpg", "convert nef to jpg free"],
  alternates: { canonical: "https://www.rawconvert.com/nef-to-jpg" },
  openGraph: pageOpenGraph("NEF to JPG Converter — Free Nikon RAW Converter Online", "Convert Nikon NEF RAW photos to JPG, PNG or WebP free online. No Lightroom or Photoshop needed, no signup. Converted in your browser — nothing is uploaded.", "/nef-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is NEF format?", a: "NEF (Nikon Electronic Format) is Nikon's proprietary RAW format. It stores all sensor data from the camera — giving maximum quality and flexibility in post-production." },
  { q: "Which Nikon cameras use NEF?", a: "All Nikon DSLRs and most mirrorless cameras: D3, D700, D850, D3500, Z6, Z7, Z8, Z9, and many others." },
  { q: "Will the full resolution be preserved?", a: "Yes — RawConvert extracts the full-resolution embedded JPEG from the NEF container, preserving the original megapixel count." },
  { q: "What quality setting should I use?", a: "90% (default) is ideal for sharing and web use. Use 95–100% for client delivery or printing." },
];

export default function NefToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "nef-to-jpg", name: "NEF to JPG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="NEF to JPG converter" subtitle="Convert Nikon RAW (.nef) files to shareable JPG — no Lightroom or Photoshop needed." acceptExtensions={[".nef", ".NEF"]} inputFormat="nef" defaultOutputFormat="jpg" engine="raw" outputFormats={["jpg", "png", "webp", "tiff"]} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="nef-to-jpg" />
      </div>
    </>
  );
}
