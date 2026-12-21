import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "RAF to JPG Converter — Free Fujifilm RAW Converter Online";
const DESCRIPTION =
  "Convert Fujifilm RAF RAW photos to JPG, PNG or WebP free online. Works with X-T, X-S, X-E, X100 and GFX cameras. No software, no signup, no watermarks.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["raf to jpg", "raf to jpg converter", "fujifilm raw to jpg", "convert raf to jpg online free", "fuji raw converter"],
  alternates: { canonical: "https://www.rawconvert.com/raf-to-jpg" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/raf-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is a RAF file?", a: "RAF is Fujifilm's RAW format. It stores the unprocessed data from the camera's X-Trans or Bayer sensor, along with a JPEG preview the camera renders when you take the shot." },
  { q: "Which Fujifilm cameras use RAF?", a: "Every Fujifilm camera that shoots RAW: the X-T, X-S, X-E, X-H and X-Pro series, the X100 line and the GFX medium-format bodies." },
  { q: "Will my film simulation be kept?", a: "With Full resolution off, yes: the JPG is the preview the camera rendered with your film simulation (Classic Chrome, Velvia, Acros and so on). Full resolution mode decodes the sensor data itself, so it gives a neutral rendering without the film simulation." },
  { q: "Is the output full resolution?", a: "Switch on Full resolution to decode every pixel (6240 × 4160 on an X-T3). Fujifilm's X-Trans sensor is slow to decode, so expect 20–30 seconds on a computer. With it off, you get the camera's embedded preview, which is instant but smaller (4416 × 2944 on an X-T3) and keeps your film simulation." },
];

export default function RafToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "raf-to-jpg", name: "RAF to JPG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool title="RAF to JPG converter" subtitle="Convert Fujifilm RAW (.raf) files to shareable JPG — no X RAW Studio or Lightroom needed." acceptExtensions={[".raf", ".RAF"]} inputFormat="raf" defaultOutputFormat="jpg" engine="raw" outputFormats={["jpg", "png", "webp", "tiff"]} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="raf-to-jpg" />
      </div>
    </>
  );
}
