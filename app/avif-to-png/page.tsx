import type { Metadata } from "next";
import Link from "next/link";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ToolGuide from "@/components/ToolGuide";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "AVIF to PNG Converter — Convert AVIF to PNG Online Free";
const DESCRIPTION =
  "Convert AVIF to PNG online free. Lossless output that opens in Windows, Photoshop, Word and older apps, with transparency kept. Also converts AVIF to JPG or WebP. No signup.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["avif to png", "convert avif to png", "avif to png converter", "avif file to png", "online avif to png converter", "avif to jpg"],
  alternates: { canonical: "https://www.rawconvert.com/avif-to-png" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/avif-to-png"),
};

const FAQ_ITEMS = [
  { q: "How do I convert AVIF to PNG?", a: "Drop your .avif file into the converter above, keep PNG as the output format and click Convert. Download the PNG when it's done. No software or account needed." },
  { q: "What is an AVIF file?", a: "AVIF (AV1 Image File Format) is a modern image format based on the AV1 video codec. It makes files around half the size of JPG at the same quality, so websites increasingly serve images as AVIF. Many apps still can't open it." },
  { q: "Why won't my AVIF file open?", a: "Older versions of Windows, Photoshop, Word, PowerPoint and many upload forms don't support AVIF. Converting to PNG or JPG makes the image open everywhere." },
  { q: "Will I lose quality converting AVIF to PNG?", a: "No. PNG is lossless, so the PNG keeps every pixel of the decoded AVIF image, and transparent backgrounds are kept too. The PNG file will usually be larger than the AVIF." },
  { q: "Should I convert AVIF to PNG or JPG?", a: "Choose PNG for graphics, screenshots and images with transparency, or when you'll edit the image further. Choose JPG for photos when you want a smaller file. Switch the Output format before converting." },
  { q: "Is this AVIF converter free?", a: "Yes, it's free with no watermark and no signup. Your image is converted in memory and sent straight back; we never store it." },
];

export default function AvifToPngPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "avif-to-png", name: "AVIF to PNG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool
        title="AVIF to PNG converter"
        subtitle="Convert AVIF images to lossless PNG, or to JPG and WebP — free online, no signup."
        acceptExtensions={[".avif"]}
        inputFormat="avif"
        defaultOutputFormat="png"
      />
      <div className="max-w-2xl mx-auto px-4">
        <ToolGuide
          howToTitle="How to convert AVIF to PNG"
          steps={[
            <>Drag your .avif file onto the box above, or click <strong>Choose file</strong>.</>,
            <>Keep the output format on <strong>PNG</strong>, or choose JPG for a smaller photo file.</>,
            <>Click <strong>Convert</strong>.</>,
            <>Download your PNG.</>,
          ]}
          sections={[
            {
              heading: "Why convert AVIF to PNG?",
              body: (
                <>
                  <p>
                    AVIF is excellent for websites, but support outside the browser is patchy. If an AVIF image won&apos;t
                    open in your photo editor, won&apos;t insert into a document or gets rejected by an upload form,
                    converting it to PNG fixes that. PNG is supported by every operating system and app, and because
                    it&apos;s lossless you don&apos;t lose any detail in the conversion.
                  </p>
                  <p>
                    AVIF images saved from websites are often small, so the PNG may be noticeably larger in file size.
                    That&apos;s normal: PNG stores every pixel without lossy compression.
                  </p>
                </>
              ),
            },
            {
              heading: "AVIF vs PNG vs WebP",
              body: (
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>AVIF:</strong> smallest files, best for websites, limited app support.</li>
                  <li><strong>PNG:</strong> lossless, supports transparency, opens everywhere, larger files.</li>
                  <li><strong>WebP:</strong> a middle ground with wide browser support. Convert with <Link href="/webp-to-jpg">WebP to JPG</Link> or <Link href="/png-to-webp">PNG to WebP</Link>.</li>
                </ul>
              ),
            },
          ]}
        />
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="avif-to-png" />
      </div>
    </>
  );
}
