import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "WebP to JPG Converter — Free Online",
  description: "Convert WebP images to JPG free online. WebP is Google's modern format — convert to JPG for wider compatibility.",
  keywords: ["webp to jpg", "webp to jpg converter", "convert webp to jpeg online free", "webp to png"],
  alternates: { canonical: "https://rawconvert.com/webp-to-jpg" },
};

const FAQ_ITEMS = [
  { q: "What is WebP format?", a: "WebP is Google's modern image format that offers 25–35% smaller file sizes than JPG or PNG at equivalent quality. It's widely used on the web but not all apps support it." },
  { q: "Why convert WebP to JPG?", a: "Some older apps, devices, and workflows don't support WebP. Converting to JPG ensures compatibility with any image editor, email client, or device." },
  { q: "Can I convert WebP to PNG instead?", a: "Yes — after uploading, use the Output Format selector to switch to PNG before converting. PNG is better when you need a transparent background." },
];

export default function WebpToJpgPage() {
  return (
    <>
      <ConverterTool title="WebP to JPG converter" subtitle="Convert Google WebP images to universally compatible JPG — free online." acceptExtensions={[".webp"]} inputFormat="webp" defaultOutputFormat="jpg" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="webp-to-jpg" />
      </div>
    </>
  );
}
