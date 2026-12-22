import type { Metadata } from "next";
import Link from "next/link";
import ImageResizeTool from "@/components/ImageResizeTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ToolGuide from "@/components/ToolGuide";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "Image Resizer — Resize & Scale Images Online Free";
const DESCRIPTION =
  "Free online image resizer. Resize or scale JPG, PNG and WebP images to exact pixel dimensions, change photo resolution and keep the aspect ratio. No signup, no watermark.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["image resizer", "resize image online", "image scaling", "image size converter", "photo resolution converter", "image resizer online", "resize image"],
  alternates: { canonical: "https://www.rawconvert.com/image-resize" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/image-resize"),
};

const FAQ_ITEMS = [
  { q: "How do I resize an image online?", a: "Drop your image into the resizer above, type the width or height you want in pixels, choose a fit mode and output format, then click Resize and download the result. With the aspect ratio locked, the other side is calculated for you." },
  { q: "How do I change the resolution of a photo?", a: "A photo's resolution is its size in pixels, for example 4000 × 3000. Enter new pixel dimensions here to change it, for example 1920 × 1440 for a smaller file that still looks sharp on screens." },
  { q: "Will resizing reduce image quality?", a: "Scaling an image down keeps it sharp. Scaling up (enlarging) makes it softer, because the extra pixels have to be estimated, so avoid enlarging beyond about 150% of the original size." },
  { q: "What do the fit modes mean?", a: "Inside (default) fits the image within your width and height without cropping. Cover fills the exact size and crops the overflow. Contain fits the image and pads the empty space. Fill stretches the image to the exact size, which can distort it." },
  { q: "Can I resize without keeping the aspect ratio?", a: "Yes. Click the lock to unlink width and height, enter both values and choose Fill or Cover." },
  { q: "Which formats can I resize?", a: "JPG, PNG, WebP and GIF images, and you can save the result as JPG, PNG or WebP. That also makes this an image size and format converter in one step." },
];

export default function ImageResizePage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "image-resize", name: "Image Resizer", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ImageResizeTool />
      <div className="max-w-2xl mx-auto px-4">
        <ToolGuide
          howToTitle="How to resize an image"
          steps={[
            <>Drag an image onto the box above, or click to choose one. Its current size in pixels is shown.</>,
            <>Enter the new <strong>width</strong> or <strong>height</strong>. With the aspect ratio locked, the other side updates automatically.</>,
            <>Pick a <strong>fit mode</strong> and an output format (JPG, PNG or WebP).</>,
            <>Click <strong>Resize</strong> and download your resized image.</>,
          ]}
          sections={[
            {
              heading: "Common image sizes",
              body: (
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>Website hero or full-width banner:</strong> 1920 × 1080 px</li>
                  <li><strong>Blog or article image:</strong> 1200 × 675 px (16:9) or 1200 × 800 px (3:2)</li>
                  <li><strong>Social media share image:</strong> 1200 × 630 px</li>
                  <li><strong>Instagram post:</strong> 1080 × 1080 px (square) or 1080 × 1350 px (portrait)</li>
                  <li><strong>Profile picture or thumbnail:</strong> 400 × 400 px</li>
                </ul>
              ),
            },
            {
              heading: "Image scaling: up vs down",
              body: (
                <p>
                  Scaling down (making an image smaller) throws away pixels you don&apos;t need, so the result stays sharp
                  and the file gets much smaller. This is ideal for email attachments, upload limits and faster web
                  pages. Scaling up has to invent new pixels, so it can only go so far before the image looks soft.
                  Start from the largest original you have.
                </p>
              ),
            },
            {
              heading: "Make images smaller for the web",
              body: (
                <p>
                  For the smallest files, resize to the size your page actually displays and save as WebP. You can also
                  convert existing images with <Link href="/png-to-webp">PNG to WebP</Link>, or turn camera photos into
                  shareable JPGs with <Link href="/raw-to-jpg">RAW to JPG</Link> and <Link href="/heic-to-jpg">HEIC to JPG</Link>.
                </p>
              ),
            },
          ]}
        />
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="image-resize" />
      </div>
    </>
  );
}
