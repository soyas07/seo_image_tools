import type { Metadata } from "next";
import ImageResizeTool from "@/components/ImageResizeTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Image Resize Online — Free Image Resizer",
  description: "Resize images online free to exact pixel dimensions. Supports JPG, PNG, WebP. Maintains aspect ratio. No signup needed.",
  keywords: ["image resize online", "resize image free", "image resizer", "resize jpg online", "resize png online free"],
  alternates: { canonical: "https://rawconvert.com/image-resize" },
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
      <ImageResizeTool />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="image-resize" />
      </div>
    </>
  );
}
