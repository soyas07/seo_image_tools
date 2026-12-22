import type { Metadata } from "next";
import Link from "next/link";
import HomeTools from "@/components/HomeTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, pageOpenGraph } from "@/lib/seo";

const TITLE = "Free RAW Converter Online — NEF, CR2, ARW & HEIC to JPG | RawConvert";
const DESCRIPTION =
  "Free online RAW converter: turn Nikon NEF, Canon CR2 and Sony ARW photos into JPG, convert HEIC, AVIF, WebP and TIFF, or save a JPG as lossless TIFF. No signup, no watermarks.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["raw converter", "raw converters", "raw converter online", "raw to jpg", "jpg to raw", "image converter", "heic to jpg"],
  alternates: { canonical: SITE_URL },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, ""),
};

const FAQ_ITEMS = [
  {
    q: "What is a RAW converter?",
    a: "A RAW converter turns the unprocessed files a camera saves (Nikon NEF, Canon CR2, Sony ARW, DNG and others) into standard images like JPG or PNG that open on any device, upload to any site and print anywhere.",
  },
  {
    q: "Which RAW formats can RawConvert open?",
    a: "Nikon NEF, Canon CR2, Sony ARW, Adobe DNG (including iPhone ProRAW), Fujifilm RAF and Olympus / OM System ORF. Each has its own converter, or use the RAW to JPG converter for any of them.",
  },
  {
    q: "Can I convert JPG to RAW?",
    a: "Not truly: a JPG has already discarded the sensor data a RAW file contains. Our JPG to RAW tool converts JPEGs to lossless TIFF or PNG instead, so later edits don't add more compression loss.",
  },
  {
    q: "Do I need Lightroom or Photoshop?",
    a: "No. There's nothing to install and no account to create.",
  },
  {
    q: "What happens to my files?",
    a: "RAW and JPG to RAW conversions run entirely in your browser, so those files never leave your device. Other formats are converted in memory on our server and sent straight back; they are never stored. We never share them or use them for anything else.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <HomeTools />
      <div className="max-w-3xl mx-auto px-4 mb-12">
        <section className="space-y-3 text-sm text-gray-600 leading-relaxed mb-8">
          <h2 className="text-base font-medium text-gray-900">Convert camera RAW files to JPG online</h2>
          <p>
            RAW files hold everything your camera&apos;s sensor recorded, but most apps, websites and phones can&apos;t open
            them. RawConvert is a free RAW converter that turns them into JPG, PNG or WebP in seconds:{" "}
            <Link href="/nef-to-jpg" className="text-blue-600 hover:underline">NEF to JPG</Link> for Nikon,{" "}
            <Link href="/cr2-to-jpg" className="text-blue-600 hover:underline">CR2 to JPG</Link> for Canon,{" "}
            <Link href="/arw-to-jpg" className="text-blue-600 hover:underline">ARW to JPG</Link> for Sony,{" "}
            <Link href="/dng-to-jpg" className="text-blue-600 hover:underline">DNG to JPG</Link> for iPhone ProRAW and Leica,{" "}
            <Link href="/raf-to-jpg" className="text-blue-600 hover:underline">RAF to JPG</Link> for Fujifilm and{" "}
            <Link href="/orf-to-jpg" className="text-blue-600 hover:underline">ORF to JPG</Link> for Olympus. Not sure which you have? The{" "}
            <Link href="/raw-to-jpg" className="text-blue-600 hover:underline">RAW to JPG converter</Link> accepts all of them.
          </p>
          <h2 className="text-base font-medium text-gray-900 pt-2">Looking to convert JPG to RAW?</h2>
          <p>
            A JPEG can&apos;t be turned back into a real RAW file, because the extra sensor data was discarded when it was
            saved. What you can do is convert it to a lossless format.{" "}
            <Link href="/jpg-to-raw" className="text-blue-600 hover:underline">Our JPG to RAW converter</Link> saves your
            JPEG as TIFF or PNG, so editing and re-saving it never adds more compression loss.
          </p>
          <h2 className="text-base font-medium text-gray-900 pt-2">More image converters</h2>
          <p>
            Convert iPhone photos with <Link href="/heic-to-jpg" className="text-blue-600 hover:underline">HEIC to JPG</Link>{" "}
            (or <Link href="/batch-heic-to-jpg" className="text-blue-600 hover:underline">50 at once</Link>), open next-gen
            files with <Link href="/avif-to-png" className="text-blue-600 hover:underline">AVIF to PNG</Link> and{" "}
            <Link href="/webp-to-jpg" className="text-blue-600 hover:underline">WebP to JPG</Link>, or{" "}
            <Link href="/image-resize" className="text-blue-600 hover:underline">resize an image</Link> to exact pixel
            dimensions.
          </p>
        </section>
        <FAQ items={FAQ_ITEMS} />
      </div>
    </>
  );
}
