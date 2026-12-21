import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "PNG to WebP Converter — Free Online",
  description: "Convert PNG images to WebP free online. Reduce file size by up to 35% for faster websites. No signup required.",
  keywords: ["png to webp", "png to webp converter", "convert png to webp online free", "jpg to webp"],
  alternates: { canonical: "https://www.rawconvert.com/png-to-webp" },
  openGraph: pageOpenGraph("PNG to WebP Converter — Free Online", "Convert PNG images to WebP free online. Reduce file size by up to 35% for faster websites. No signup required.", "/png-to-webp"),
};

const FAQ_ITEMS = [
  { q: "How much smaller will the WebP file be?", a: "WebP is typically 25–35% smaller than PNG at equivalent visual quality. For photos, savings can reach 50% compared to JPG." },
  { q: "Does WebP support transparency?", a: "Yes — WebP supports alpha transparency just like PNG, making it a drop-in replacement for web use." },
  { q: "Is WebP supported by all browsers?", a: "Yes — Chrome, Firefox, Safari 14+, Edge, and Opera all support WebP. It's safe to use for any modern web project." },
];

export default function PngToWebpPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "png-to-webp", name: "PNG to WebP Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="PNG to WebP converter" subtitle="Compress PNG images to WebP for faster websites — free, no signup." acceptExtensions={[".png"]} inputFormat="png" defaultOutputFormat="webp" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="png-to-webp" />
      </div>
    </>
  );
}
