import type { Metadata } from "next";
import Link from "next/link";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ToolGuide from "@/components/ToolGuide";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "PNG to WebP Converter — Free Online, Keeps Transparency";
const DESCRIPTION =
  "Convert PNG to WebP online free. Make images 25–35% smaller for a faster website while keeping transparent backgrounds. No signup, no watermark, adjustable quality.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["png to webp", "png to webp converter", "convert png to webp", "png to webp converter online free", "png to webp free", "jpg to webp"],
  alternates: { canonical: "https://www.rawconvert.com/png-to-webp" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/png-to-webp"),
};

const FAQ_ITEMS = [
  { q: "How do I convert PNG to WebP?", a: "Drop your PNG into the converter above, keep WebP as the output format, set the quality and click Convert. Then download the WebP file. It's free and needs no account." },
  { q: "How much smaller will the WebP file be?", a: "Usually 25–35% smaller than the PNG for graphics, and often more for photos saved as PNG. The savings badge next to each converted file shows the exact reduction." },
  { q: "Does WebP keep PNG transparency?", a: "Yes. WebP supports transparent backgrounds just like PNG, so logos, icons and cut-out images convert cleanly." },
  { q: "What quality should I use?", a: "80–90% is a good default for websites: the image looks the same and the file is much smaller. Use 95–100% for detailed graphics where you can see compression artifacts." },
  { q: "Do all browsers support WebP?", a: "Yes. Chrome, Edge, Firefox, Opera and Safari (version 14 and later) all display WebP, so it's safe to use on any modern website." },
  { q: "Is WebP better for SEO?", a: "Smaller images make pages load faster, which improves Core Web Vitals such as Largest Contentful Paint. Google's PageSpeed Insights recommends serving images in WebP or AVIF for this reason." },
];

export default function PngToWebpPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "png-to-webp", name: "PNG to WebP Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool
        title="PNG to WebP converter"
        subtitle="Convert PNG to WebP for smaller, faster-loading images — transparency kept, free online."
        acceptExtensions={[".png"]}
        inputFormat="png"
        defaultOutputFormat="webp"
      />
      <div className="max-w-2xl mx-auto px-4">
        <ToolGuide
          howToTitle="How to convert PNG to WebP"
          steps={[
            <>Drag your PNG onto the box above, or click <strong>Choose file</strong>.</>,
            <>Keep the output format on <strong>WebP</strong>.</>,
            <>Set the quality: 80–90% suits most websites.</>,
            <>Click <strong>Convert</strong> and download the WebP file.</>,
          ]}
          sections={[
            {
              heading: "Why convert PNG to WebP?",
              body: (
                <>
                  <p>
                    Large PNG images are one of the most common reasons websites load slowly. WebP stores the same image
                    in a much smaller file, supports transparency and is displayed by every modern browser. Converting
                    your PNGs to WebP is one of the easiest ways to speed up a site and pass the &ldquo;serve images in
                    next-gen formats&rdquo; check in PageSpeed Insights.
                  </p>
                  <p>
                    Keep your original PNGs: they&apos;re still the best format for editing, and some email clients and
                    older apps don&apos;t support WebP.
                  </p>
                </>
              ),
            },
            {
              heading: "Need the opposite?",
              body: (
                <p>
                  If a WebP image won&apos;t open in your app, convert it back with <Link href="/webp-to-jpg">WebP to JPG</Link>{" "}
                  (choose PNG as the output for transparent images). For pages that need an exact size, use the{" "}
                  <Link href="/image-resize">image resizer</Link> first.
                </p>
              ),
            },
          ]}
        />
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="png-to-webp" />
      </div>
    </>
  );
}
