import type { Metadata } from "next";
import ImageResizeTool from "@/components/ImageResizeTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Resize Image Online — Free Image Resizer for JPG, PNG, WebP",
  description: "Resize images online free to exact pixel dimensions. Keep the aspect ratio or set width and height freely. Supports JPG, PNG and WebP — no signup, no watermarks.",
  keywords: ["image resize online", "resize image free", "image resizer", "resize jpg online", "resize png online free"],
  alternates: { canonical: "https://www.rawconvert.com/image-resize" },
  openGraph: pageOpenGraph("Resize Image Online — Free Image Resizer for JPG, PNG, WebP", "Resize images online free to exact pixel dimensions. Keep the aspect ratio or set width and height freely. Supports JPG, PNG and WebP — no signup, no watermarks.", "/image-resize"),
};

const FAQ_ITEMS = [
  { q: "Will resizing reduce image quality?", a: "Scaling down is lossless in visual terms. Scaling up (enlarging) will soften the image since pixels have to be interpolated — for best results, avoid upscaling beyond 150% of the original." },
  { q: "What does 'Inside' fit mode mean?", a: "Inside (default) scales the image to fit within your target dimensions without cropping or distorting. The output may be slightly smaller than requested if the aspect ratio doesn't match exactly." },
  { q: "Can I resize without maintaining aspect ratio?", a: "Yes — toggle 'Aspect free' and enter independent width and height values. Use the 'Fill' fit mode to stretch to exact dimensions." },
  { q: "What is the maximum file size?", a: "50 MB per file. For very large images (50+ megapixel RAW conversions), processing may take 10–30 seconds." },
];

export default function ImageResizePage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "image-resize", name: "Resize Image Online", description: String(metadata.description), faq: FAQ_ITEMS })} />
      <ImageResizeTool />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="image-resize" />
      </div>
    </>
  );
}
