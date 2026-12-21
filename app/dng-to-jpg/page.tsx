import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "DNG to JPG Converter — Free Adobe DNG & ProRAW Converter";
const DESCRIPTION =
  "Convert DNG RAW files to JPG, PNG or WebP free online. Works with Adobe DNG, iPhone ProRAW, Pixel, Leica, Pentax and DJI drone photos. No signup, no watermarks.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["dng to jpg", "dng to jpg converter", "convert dng to jpg online free", "proraw to jpg", "dng converter"],
  alternates: { canonical: "https://www.rawconvert.com/dng-to-jpg" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/dng-to-jpg"),
};

const FAQ_ITEMS = [
  { q: "What is a DNG file?", a: "DNG (Digital Negative) is an open RAW format created by Adobe. Unlike brand-specific formats such as NEF or CR2, any camera maker or app can use it, so you'll find DNG files from many different devices." },
  { q: "Which cameras and phones save DNG?", a: "Leica, Pentax, Ricoh and Hasselblad cameras, DJI drones, iPhone ProRAW, Google Pixel and Samsung Expert RAW, plus any RAW file you've converted with Adobe DNG Converter or exported from Lightroom as DNG." },
  { q: "Can I convert iPhone ProRAW photos to JPG?", a: "Yes. ProRAW images are saved as .dng files. Drop one here and download a JPG you can share, upload or open on any device." },
  { q: "Why is my converted JPG smaller than the original resolution?", a: "By default we use the preview image stored inside the DNG. Most cameras and iPhones store a full-size one, but some apps embed a smaller preview. Switch on Full resolution to decode every pixel from the sensor data instead." },
];

export default function DngToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "dng-to-jpg", name: "DNG to JPG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool title="DNG to JPG converter" subtitle="Convert Adobe DNG and iPhone ProRAW files to shareable JPG — no Lightroom needed." acceptExtensions={[".dng", ".DNG"]} inputFormat="dng" defaultOutputFormat="jpg" engine="raw" outputFormats={["jpg", "png", "webp", "tiff"]} />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="dng-to-jpg" />
      </div>
    </>
  );
}
