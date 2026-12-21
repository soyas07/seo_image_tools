import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ARW to JPG Converter — Free Sony RAW Converter Online",
  description: "Convert Sony ARW RAW photos from Alpha cameras to JPG, PNG or WebP free online. Full resolution, no editing software, no signup. Converted in your browser.",
  keywords: ["arw to jpg", "sony raw to jpg", "arw to jpg online", "convert arw to jpg free"],
  alternates: { canonical: "https://www.rawconvert.com/arw-to-jpg" },
  openGraph: pageOpenGraph("ARW to JPG Converter — Free Sony RAW Converter Online", "Convert Sony ARW RAW photos from Alpha cameras to JPG, PNG or WebP free online. Full resolution, no editing software, no signup. Converted in your browser.", "/arw-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is an ARW file?", a: "ARW (Alpha RAW) is Sony's RAW format used in Alpha, RX, and ZV series cameras. It stores the camera's sensor data for professional editing." },
  { q: "Which Sony cameras use ARW?", a: "All Sony Alpha mirrorless cameras (A7, A7R, A7S, A9 series), RX100, RX10, A6000 series, and ZV cameras produce ARW files." },
  { q: "What resolution will the JPG be?", a: "Switch on Full resolution for every pixel your camera captured (for example 6000 × 4000 on an A7 III or A6000). It decodes the sensor data in your browser and takes about 10 seconds on a computer. With it off, you get the small preview Sony embeds in ARW files, typically 1616 × 1080, which is instant and fine for quick sharing." },
  { q: "Will I lose image quality?", a: "With Full resolution off and JPG output, you get the camera's own preview JPEG untouched. In Full resolution mode the default 90% quality is visually lossless; use 95–100% if you plan to edit further, or choose TIFF." },
];

export default function ArwToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "arw-to-jpg", name: "ARW to JPG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="ARW to JPG converter" subtitle="Convert Sony Alpha RAW (.arw) files to shareable JPG — no editing software required." acceptExtensions={[".arw", ".ARW"]} inputFormat="arw" defaultOutputFormat="jpg" engine="raw" outputFormats={["jpg", "png", "webp", "tiff"]} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="arw-to-jpg" />
      </div>
    </>
  );
}
