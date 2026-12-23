import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "TIFF to JPG Converter — Free Online",
  description: "Convert TIFF and TIF images to JPG free online. Handles large files up to 200 MB, right in your browser, and can also output PNG or WebP. No uploads, no signup, no watermarks.",
  keywords: ["tiff to jpg", "tiff to jpg converter online", "convert tiff to jpeg free", "tif to jpg"],
  alternates: { canonical: "https://rawconvert.com/tiff-to-jpg" },
  openGraph: pageOpenGraph("TIFF to JPG Converter — Free Online", "Convert TIFF and TIF images to JPG free online. Handles large files up to 200 MB, right in your browser, and can also output PNG or WebP. No uploads, no signup, no watermarks.", "/tiff-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is TIFF format?", a: "TIFF (Tagged Image File Format) is a lossless raster format widely used in professional photography, scanning, and desktop publishing. Files are large but preserve maximum quality." },
  { q: "Why convert TIFF to JPG?", a: "TIFF files can be 10–100 MB each, making them impractical for web use, email, or social media. JPG reduces file size by 80–90% while remaining visually identical for most uses." },
  { q: "Will I lose image data?", a: "JPG compression is lossy, but at 85–95% quality the difference is invisible. For archiving, keep your original TIFF and use the JPG for sharing." },
];

export default function TiffToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "tiff-to-jpg", name: "TIFF to JPG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="TIFF to JPG converter" subtitle="Convert large TIFF images to compact JPG — free, no software needed." acceptExtensions={[".tiff", ".tif"]} inputFormat="tiff" defaultOutputFormat="jpg" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="tiff-to-jpg" />
      </div>
    </>
  );
}
