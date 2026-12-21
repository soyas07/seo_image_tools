import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "ORF to JPG Converter — Free Olympus & OM System RAW Converter";
const DESCRIPTION =
  "Convert Olympus and OM System ORF RAW photos to JPG, PNG or WebP free online. Works with OM-D, PEN and OM-1 cameras. No software, no signup, no watermarks.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["orf to jpg", "orf to jpg converter", "olympus raw to jpg", "convert orf to jpg online free", "om system raw to jpg"],
  alternates: { canonical: "https://www.rawconvert.com/orf-to-jpg" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/orf-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is an ORF file?", a: "ORF (Olympus RAW Format) is the RAW format used by Olympus cameras and, since 2021, by OM System cameras. It holds the unprocessed sensor data plus a JPEG preview rendered by the camera." },
  { q: "Which cameras use ORF?", a: "Olympus OM-D (E-M1, E-M5, E-M10), PEN and Tough cameras, and OM System bodies such as the OM-1, OM-5 and OM-3." },
  { q: "Is the output full resolution?", a: "Switch on Full resolution to decode every pixel from the sensor (4608 × 3456 on an E-M10 III), in about 10 seconds on a computer. With it off, you get the preview Olympus embeds in the ORF, which is instant but smaller (3200 × 2400 on an E-M10 III)." },
  { q: "Do I need OM Workspace or Lightroom?", a: "Not for quick conversions. Drop the ORF here and download a JPG in seconds. It is converted in your browser, so nothing is uploaded and there is nothing to install." },
];

export default function OrfToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "orf-to-jpg", name: "ORF to JPG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool title="ORF to JPG converter" subtitle="Convert Olympus and OM System RAW (.orf) files to shareable JPG — no software needed." acceptExtensions={[".orf", ".ORF"]} inputFormat="orf" defaultOutputFormat="jpg" engine="raw" outputFormats={["jpg", "png", "webp", "tiff"]} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="orf-to-jpg" />
      </div>
    </>
  );
}
