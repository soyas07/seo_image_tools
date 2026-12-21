import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "BMP to PNG Converter — Free Online",
  description: "Convert BMP images to PNG free online. BMP files are large and uncompressed — PNG gives you lossless quality at a fraction of the size.",
  keywords: ["bmp to png", "bmp to png converter", "convert bmp to png online free", "bmp to jpg"],
  alternates: { canonical: "https://www.rawconvert.com/bmp-to-png" },
  openGraph: pageOpenGraph("BMP to PNG Converter — Free Online", "Convert BMP images to PNG free online. BMP files are large and uncompressed — PNG gives you lossless quality at a fraction of the size.", "/bmp-to-png"),
};

const FAQ_ITEMS = [
  { q: "What is BMP format?", a: "BMP (Bitmap) is an uncompressed raster format native to Windows. Files are very large — a 1920×1080 BMP can be over 6 MB compared to under 100 KB for a PNG." },
  { q: "Does converting BMP to PNG lose quality?", a: "No — both BMP and PNG are lossless formats, so conversion preserves 100% of the image quality." },
  { q: "Should I convert to PNG or JPG?", a: "Use PNG if your image has sharp edges, text, or a transparent background. Use JPG if it's a photograph and file size is the priority." },
];

export default function BmpToPngPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "bmp-to-png", name: "BMP to PNG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="BMP to PNG converter" subtitle="Convert uncompressed BMP files to compact PNG — free, lossless, instant." acceptExtensions={[".bmp"]} inputFormat="bmp" defaultOutputFormat="png" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="bmp-to-png" />
      </div>
    </>
  );
}
