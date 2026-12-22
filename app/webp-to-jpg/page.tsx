import type { Metadata } from "next";
import Link from "next/link";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ToolGuide from "@/components/ToolGuide";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "WebP to JPG Converter — Convert WebP to JPEG Online Free";
const DESCRIPTION =
  "Convert WebP to JPG (JPEG) online free. Turn any .webp image saved from Chrome, Google Images or a website into a JPG that opens everywhere. Also converts WebP to PNG. No signup.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["webp to jpg", "convert webp to jpg", "webp to jpg converter", "webp to jpeg", "webp to jpg online", "webp file to jpg", "webp to png"],
  alternates: { canonical: "https://www.rawconvert.com/webp-to-jpg" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/webp-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "How do I convert WebP to JPG?", a: "Drop your .webp file into the converter above, keep JPG as the output format and click Convert. Your JPG is ready to download in a second or two. There is nothing to install and no account to create." },
  { q: "Why do images save as WebP?", a: "Many websites, including Google Images, serve pictures as WebP because the files are smaller and pages load faster. When you right-click and save, your browser keeps that format, so you end up with a .webp file even though the image looked like a normal photo." },
  { q: "Is JPEG the same as JPG?", a: "Yes. JPG and JPEG are the same format; the shorter .jpg extension dates from older versions of Windows that only allowed three-letter extensions. Converting WebP to JPG and WebP to JPEG give exactly the same file." },
  { q: "Will converting WebP to JPG lose quality?", a: "Very little. At the default 90% quality the JPG looks the same as the WebP. JPG can't store transparency, so transparent areas become white. If your image has a transparent background, convert WebP to PNG instead." },
  { q: "Can I convert WebP to PNG instead?", a: "Yes. Choose PNG in the Output format box before converting. PNG is lossless and keeps transparent backgrounds." },
  { q: "How do I open a WebP file on Windows or Mac?", a: "Recent versions of Windows Photos and macOS Preview can open WebP, but many editors, upload forms and older apps can't. Converting to JPG is the simplest way to make the image work everywhere." },
  { q: "Is this WebP converter free and safe?", a: "Yes, it's free with no watermark and no signup. Your image is converted in memory and sent straight back to you; we never store it." },
];

export default function WebpToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "webp-to-jpg", name: "WebP to JPG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool
        title="WebP to JPG converter"
        subtitle="Convert WebP images to JPG (JPEG) or PNG online — free, no signup, no watermark."
        acceptExtensions={[".webp"]}
        inputFormat="webp"
        defaultOutputFormat="jpg"
      />
      <div className="max-w-2xl mx-auto px-4">
        <ToolGuide
          howToTitle="How to convert WebP to JPG"
          steps={[
            <>Drag your .webp file onto the box above, or click <strong>Choose file</strong>.</>,
            <>Leave the output format on <strong>JPG</strong>, or pick PNG if the image has a transparent background.</>,
            <>Adjust the quality if you want (90% is visually identical to the original).</>,
            <>Click <strong>Convert</strong> and download your JPG.</>,
          ]}
          sections={[
            {
              heading: "What is a WebP file?",
              body: (
                <>
                  <p>
                    WebP is an image format created by Google. It makes files 25–35% smaller than JPG or PNG at the same
                    quality, so websites use it to load faster. The downside is compatibility: plenty of photo editors,
                    printing services, upload forms, email clients and older phones still can&apos;t open WebP files.
                  </p>
                  <p>
                    JPG (also written JPEG) is supported by practically every device and app ever made, which is why
                    converting WebP to JPG is the quickest fix when an image won&apos;t open or upload.
                  </p>
                </>
              ),
            },
            {
              heading: "WebP to JPG or WebP to PNG?",
              body: (
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>JPG</strong> for photos: smaller files and works everywhere.</li>
                  <li><strong>PNG</strong> for logos, screenshots, graphics and anything with a transparent background.</li>
                </ul>
              ),
            },
            {
              heading: "Other converters",
              body: (
                <p>
                  Going the other way? Use <Link href="/png-to-webp">PNG to WebP</Link> to shrink images for your website.
                  For newer formats, try <Link href="/avif-to-png">AVIF to PNG</Link> or{" "}
                  <Link href="/heic-to-jpg">HEIC to JPG</Link> for iPhone photos.
                </p>
              ),
            },
          ]}
        />
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="webp-to-jpg" />
      </div>
    </>
  );
}
