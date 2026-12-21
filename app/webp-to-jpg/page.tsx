import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "WebP to JPG Converter — Free Online",
  description: "Convert WebP images to JPG free online for apps, email and older software that cannot open WebP. Also converts WebP to PNG. No signup, no watermarks.",
  keywords: ["webp to jpg", "webp to jpg converter", "convert webp to jpeg online free", "webp to png"],
  alternates: { canonical: "https://www.rawconvert.com/webp-to-jpg" },
  openGraph: pageOpenGraph("WebP to JPG Converter — Free Online", "Convert WebP images to JPG free online for apps, email and older software that cannot open WebP. Also converts WebP to PNG. No signup, no watermarks.", "/webp-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is WebP format?", a: "WebP is Google's modern image format that offers 25–35% smaller file sizes than JPG or PNG at equivalent quality. It's widely used on the web but not all apps support it." },
  { q: "Why convert WebP to JPG?", a: "Some older apps, devices, and workflows don't support WebP. Converting to JPG ensures compatibility with any image editor, email client, or device." },
  { q: "Can I convert WebP to PNG instead?", a: "Yes — after uploading, use the Output Format selector to switch to PNG before converting. PNG is better when you need a transparent background." },
];

export default function WebpToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "webp-to-jpg", name: "WebP to JPG Converter", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ConverterTool title="WebP to JPG converter" subtitle="Convert Google WebP images to universally compatible JPG — free online." acceptExtensions={[".webp"]} inputFormat="webp" defaultOutputFormat="jpg" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="webp-to-jpg" />
      </div>
    </>
  );
}
