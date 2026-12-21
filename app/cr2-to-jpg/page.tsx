import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "CR2 to JPG Converter — Free Canon RAW Converter Online",
  description: "Convert Canon CR2 RAW photos to JPG, PNG or WebP free online. Works with EOS 5D, 7D, Rebel and other Canon DSLRs. No software, no signup, no watermarks.",
  keywords: ["cr2 to jpg", "canon raw to jpg", "cr2 to jpg online converter", "convert cr2 to jpg free"],
  alternates: { canonical: "https://www.rawconvert.com/cr2-to-jpg" },
  openGraph: pageOpenGraph("CR2 to JPG Converter — Free Canon RAW Converter Online", "Convert Canon CR2 RAW photos to JPG, PNG or WebP free online. Works with EOS 5D, 7D, Rebel and other Canon DSLRs. No software, no signup, no watermarks.", "/cr2-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is a CR2 file?", a: "CR2 (Canon RAW 2) is Canon's proprietary RAW format used in EOS cameras. Files contain all sensor data for maximum post-processing flexibility." },
  { q: "Does converting CR2 to JPG lose quality?", a: "At 90% quality (our default), the converted JPG is visually identical to the camera's own JPEG output. Use 95–100% for printing." },
  { q: "Which Canon cameras use CR2 format?", a: "Most Canon EOS DSLRs from 2004 to ~2018: 5D series, 7D, Rebel series, 1D series. Newer Canon cameras use CR3 format." },
];

export default function Cr2ToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "cr2-to-jpg", name: "CR2 to JPG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="CR2 to JPG converter" subtitle="Convert Canon RAW (.cr2) files to shareable JPG — no Lightroom needed." acceptExtensions={[".cr2", ".CR2"]} inputFormat="cr2" defaultOutputFormat="jpg" engine="raw" outputFormats={["jpg", "png", "webp", "tiff"]} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="cr2-to-jpg" />
      </div>
    </>
  );
}
