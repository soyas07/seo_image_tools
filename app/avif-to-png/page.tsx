import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AVIF to PNG Converter — Free, Lossless, Online",
  description: "Convert AVIF images to lossless PNG free online so they open in Windows, Photoshop and older apps. Also converts AVIF to JPG or WebP. No signup, no watermarks.",
  keywords: ["avif to png", "avif to png converter", "convert avif to png online free", "avif to jpg"],
  alternates: { canonical: "https://www.rawconvert.com/avif-to-png" },
  openGraph: pageOpenGraph("AVIF to PNG Converter — Free, Lossless, Online", "Convert AVIF images to lossless PNG free online so they open in Windows, Photoshop and older apps. Also converts AVIF to JPG or WebP. No signup, no watermarks.", "/avif-to-png"),
};

const FAQ_ITEMS = [
  { q: "What is AVIF format?", a: "AVIF (AV1 Image File Format) is a next-generation image format derived from the AV1 video codec. It offers 50% better compression than JPG at the same quality." },
  { q: "Why convert AVIF to PNG?", a: "PNG is universally supported across all operating systems, browsers, apps, and devices. Converting AVIF → PNG makes your image compatible everywhere." },
  { q: "Will I lose quality converting AVIF to PNG?", a: "PNG is lossless, so the converted PNG will preserve all the visual quality of the AVIF source." },
];

export default function AvifToPngPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "avif-to-png", name: "AVIF to PNG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="AVIF to PNG converter" subtitle="Convert next-gen AVIF images to universally compatible PNG — free online." acceptExtensions={[".avif"]} inputFormat="avif" defaultOutputFormat="png" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="avif-to-png" />
      </div>
    </>
  );
}
