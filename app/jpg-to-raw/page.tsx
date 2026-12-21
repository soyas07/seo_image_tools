import type { Metadata } from "next";
import Link from "next/link";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "JPG to RAW Converter — Convert JPEG to Lossless TIFF Free";
const DESCRIPTION =
  "Want to convert JPG to RAW? A JPEG can't become a true camera RAW file, but you can convert it to lossless TIFF or PNG so further edits add no quality loss. Free, no signup.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["jpg to raw", "jpeg to raw converter", "convert jpg to raw", "jpg to raw converter online", "jpeg to tiff", "raw converter"],
  alternates: { canonical: "https://www.rawconvert.com/jpg-to-raw" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/jpg-to-raw"),
};

const FAQ_ITEMS = [
  {
    q: "Can you convert a JPG to a RAW file?",
    a: "Not in a meaningful way. A RAW file (NEF, CR2, ARW, DNG) holds the unprocessed data from the camera sensor. A JPG has already been processed and compressed, and that discarded data can't be recovered. Any tool that claims to make a real RAW from a JPG is only wrapping the same JPG pixels in a different container.",
  },
  {
    q: "Then what does this JPG to RAW converter do?",
    a: "It converts your JPEG to a lossless format, TIFF (the format photo editors use for working files) or PNG. Every edit and re-save after that adds no new compression artifacts, which is the main practical benefit people are looking for when they search for JPG to RAW.",
  },
  {
    q: "Will converting JPG to TIFF improve image quality?",
    a: "No. The TIFF will look identical to the JPG, including any compression artifacts already in it. What it prevents is further loss: re-saving a JPG again and again degrades it each time, while a TIFF or PNG does not.",
  },
  {
    q: "Why is the TIFF so much bigger than my JPG?",
    a: "JPG throws away detail to save space; TIFF and PNG store every pixel. A lossless file of the same photo is usually 3–10× larger. That's expected.",
  },
  {
    q: "I need to edit a JPG in Lightroom or Camera Raw. Do I need to convert it?",
    a: "No. Lightroom and Photoshop's Camera Raw filter open JPG files directly with the same sliders. Converting to TIFF is useful when you'll edit and save the file many times or hand it to someone for retouching.",
  },
  {
    q: "How do I convert RAW to JPG instead?",
    a: "Use our NEF to JPG, CR2 to JPG or ARW to JPG converters for Nikon, Canon and Sony RAW files.",
  },
];

export default function JpgToRawPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "jpg-to-raw", name: "JPG to RAW (TIFF) converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool
        title="JPG to RAW converter"
        subtitle="Convert JPEG photos to lossless TIFF or PNG for editing — the closest thing to RAW a JPG can become."
        acceptExtensions={[".jpg", ".jpeg"]}
        inputFormat="jpg"
        defaultOutputFormat="tiff"
        outputFormats={["tiff", "png"]}
        engine="lossless"
      />
      <div className="max-w-2xl mx-auto px-4">
        <section className="border-t border-gray-100 pt-8 mb-8 space-y-3 text-xs text-gray-600 leading-relaxed">
          <h2 className="text-sm font-medium text-gray-900">JPG vs RAW: what changes when you convert</h2>
          <p>
            A camera RAW file records everything the sensor captured: wider dynamic range, 12–14 bits per channel and no
            white balance baked in. When a camera or phone saves a JPG, it applies those settings, cuts the data to 8 bits
            and compresses it. That&apos;s why you can&apos;t turn a JPG back into a true RAW: the extra data no longer exists.
          </p>
          <p>
            Converting JPG to TIFF gives you a lossless working copy. Edit, save and re-open it as often as you like without
            the image degrading further, which is what most people want from a &ldquo;JPG to RAW&rdquo; conversion.
          </p>
          <p>
            Going the other way? Convert camera files with our{" "}
            <Link href="/nef-to-jpg" className="text-blue-600 hover:underline">NEF to JPG</Link>,{" "}
            <Link href="/cr2-to-jpg" className="text-blue-600 hover:underline">CR2 to JPG</Link> and{" "}
            <Link href="/arw-to-jpg" className="text-blue-600 hover:underline">ARW to JPG</Link> RAW converters, or use{" "}
            <Link href="/raw-to-jpg" className="text-blue-600 hover:underline">RAW to JPG</Link> for any camera.
          </p>
        </section>
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="jpg-to-raw" />
      </div>
    </>
  );
}
