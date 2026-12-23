import type { Metadata } from "next";
import Link from "next/link";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ToolGuide from "@/components/ToolGuide";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "HEIC to JPG Converter — Convert HEIC to JPEG Online Free";
const DESCRIPTION =
  "Convert iPhone HEIC photos to JPG (JPEG) online free. A simple HEIC converter for Windows, Mac and Android: no software, no signup, no watermark. Also converts HEIC to PNG.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["heic to jpg", "heic to jpeg", "heic converter", "heic to jpg converter", "convert heic to jpg online free", "iphone heic to jpg", "heic to png"],
  alternates: { canonical: "https://rawconvert.com/heic-to-jpg" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/heic-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "How do I convert HEIC to JPG?", a: "Drop your .heic photo into the converter above, keep JPG as the output format and click Convert. Download the JPG when it's ready. It works in any browser on Windows, Mac, Android or iPhone." },
  { q: "What is a HEIC file?", a: "HEIC (High Efficiency Image Container) is the photo format iPhones and iPads use by default since iOS 11. It stores photos at about half the size of JPG with the same quality, but Windows, Android, many websites and older apps can't open it." },
  { q: "Is HEIC to JPEG the same as HEIC to JPG?", a: "Yes. JPG and JPEG are two names for the same format, so this converter handles both. The file is saved with a .jpg extension, which every device recognises." },
  { q: "How do I convert HEIC to JPG without losing quality?", a: "Use a quality setting of 85–95%. At 90% (the default), the JPG looks the same as the original HEIC. Choose PNG if you need a lossless file for editing." },
  { q: "Can I convert multiple HEIC files at once?", a: "Yes. Use our batch HEIC to JPG converter to convert up to 50 photos in one go and download them all with one click." },
  { q: "How do I stop my iPhone saving photos as HEIC?", a: "On your iPhone, open Settings → Camera → Formats and choose Most Compatible. New photos will be saved as JPG. Existing HEIC photos still need converting." },
  { q: "Are my photos safe?", a: "Yes. Photos are converted in your browser, so they never leave your device. We never see, store or share them." },
];

export default function HeicToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "heic-to-jpg", name: "HEIC to JPG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool
        title="HEIC to JPG converter"
        subtitle="Convert iPhone HEIC photos to JPG (JPEG) or PNG — free, fast, no software needed."
        acceptExtensions={[".heic", ".heif"]}
        inputFormat="heic"
        defaultOutputFormat="jpg"
      />
      <div className="max-w-2xl mx-auto px-4">
        <ToolGuide
          howToTitle="How to convert HEIC to JPG"
          steps={[
            <>Drag your HEIC photo onto the box above, or click <strong>Choose file</strong>. HEIF files work too.</>,
            <>Keep the output format on <strong>JPG</strong>, or choose PNG.</>,
            <>Click <strong>Convert</strong>.</>,
            <>Download your JPG. For many photos at once, use <Link href="/batch-heic-to-jpg">batch HEIC to JPG</Link>.</>,
          ]}
          sections={[
            {
              heading: "Why iPhone photos are HEIC",
              body: (
                <>
                  <p>
                    Apple switched iPhones to HEIC to save storage: a HEIC photo is roughly half the size of the same
                    photo as a JPG. That works well inside Apple&apos;s apps, but as soon as you send the photo to a
                    Windows PC, an Android phone, a printing service or a website upload form, it often won&apos;t open.
                  </p>
                  <p>
                    Converting HEIC to JPEG gives you a file that opens everywhere: email, Windows, Android, social
                    media and print shops.
                  </p>
                </>
              ),
            },
            {
              heading: "HEIC to JPG on Windows, Mac and Android",
              body: (
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>Windows:</strong> Photos needs a paid HEVC extension to open HEIC. Converting here is free and needs no install.</li>
                  <li><strong>Mac:</strong> Preview can export to JPEG one photo at a time; this converter is quicker for a few files.</li>
                  <li><strong>Android and Chromebook:</strong> open this page in your browser, choose the photo and download the JPG.</li>
                </ul>
              ),
            },
          ]}
        />
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="heic-to-jpg" />
      </div>
    </>
  );
}
