import type { Metadata } from "next";
import ImageToBase64Tool from "@/components/ImageToBase64Tool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ToolGuide from "@/components/ToolGuide";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";
import AdSlot from "@/components/AdSlot";

const TITLE = "Image to Base64 Converter — JPG, PNG, SVG to Base64 Online";
const DESCRIPTION =
  "Convert an image to Base64 online free. Get the Base64 string, a data URI, an HTML img tag or CSS background-image for JPG, PNG, WebP, GIF and SVG. Runs in your browser — nothing uploaded.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["image to base64", "image to base64 converter", "convert image to base64", "jpg to base64", "png to base64", "image to base64 online", "base64 image encoder"],
  alternates: { canonical: "https://www.rawconvert.com/image-to-base64" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/image-to-base64"),
};

const FAQ_ITEMS = [
  { q: "How do I convert an image to Base64?", a: "Drop an image into the converter above. The Base64 output appears instantly; switch between the raw string, data URI, HTML img tag and CSS formats, then copy it." },
  { q: "What is Base64 image encoding?", a: "Base64 turns the binary data of an image into plain text. That text can be embedded directly in HTML, CSS, JSON or an email template, and the browser decodes it back into the image." },
  { q: "What's the difference between Base64 and a data URI?", a: "The Base64 string is just the encoded data. A data URI adds a prefix that tells the browser the file type, for example data:image/png;base64,iVBORw0…, so it can be used directly in an img src or CSS url()." },
  { q: "When should I use Base64 images?", a: "For small images such as icons, logos and placeholders under about 10 KB, where saving an extra HTTP request matters, or where you can't host a separate file, as in some email templates and single-file HTML." },
  { q: "Why not use Base64 for large images?", a: "Base64 makes the data about 33% larger and the image can't be cached separately from the page, so large images load slower. Link to a normal image file instead." },
  { q: "Is my image uploaded?", a: "No. Encoding happens entirely in your browser, so your image never leaves your device." },
];

export default function ImageToBase64Page() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "image-to-base64", name: "Image to Base64 Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ImageToBase64Tool />
      <div className="max-w-2xl mx-auto px-4">
        <ToolGuide
          howToTitle="How to convert an image to Base64"
          steps={[
            <>Drag a JPG, PNG, WebP, GIF or SVG onto the box above, or click to choose one.</>,
            <>Pick the output you need: raw Base64, data URI, HTML <code>&lt;img&gt;</code> tag or CSS <code>background-image</code>.</>,
            <>Click copy and paste it into your code.</>,
          ]}
          sections={[
            {
              heading: "Using a Base64 image in HTML and CSS",
              body: (
                <>
                  <p>In HTML, put the data URI in the image&apos;s <code>src</code>:</p>
                  <pre className="bg-gray-50 border border-gray-100 rounded-lg p-3 overflow-x-auto text-[11px]">{`<img src="data:image/png;base64,iVBORw0KGgo..." alt="Logo">`}</pre>
                  <p>In CSS, use it inside <code>url()</code>:</p>
                  <pre className="bg-gray-50 border border-gray-100 rounded-lg p-3 overflow-x-auto text-[11px]">{`.logo { background-image: url("data:image/png;base64,iVBORw0KGgo..."); }`}</pre>
                </>
              ),
            },
            {
              heading: "JPG to Base64 vs PNG to Base64",
              body: (
                <p>
                  The encoder works the same way for every format; only the data URI prefix changes
                  (<code>image/jpeg</code>, <code>image/png</code>, <code>image/webp</code>, <code>image/svg+xml</code>).
                  To keep the string short, compress or resize the image first. A smaller image means a shorter Base64 string.
                </p>
              ),
            },
          ]}
        />
        <FAQ items={FAQ_ITEMS} />
        <AdSlot slot="rectangle" className="my-6" />
        <RelatedTools currentSlug="image-to-base64" />
      </div>
    </>
  );
}
