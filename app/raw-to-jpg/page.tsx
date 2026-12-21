import type { Metadata } from "next";
import Link from "next/link";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { ACCEPTED_TYPES } from "@/lib/utils";
import { toolJsonLd, pageOpenGraph } from "@/lib/seo";

const TITLE = "RAW to JPG Converter — Free Online Camera RAW Converter";
const DESCRIPTION =
  "Convert camera RAW to JPG free online. One RAW converter for Nikon NEF, Canon CR2, Sony ARW, Adobe DNG, Fujifilm RAF and Olympus ORF. No software, no signup.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["raw to jpg", "raw converter", "raw converters", "raw to jpg converter online", "convert raw to jpg free", "camera raw converter"],
  alternates: { canonical: "https://www.rawconvert.com/raw-to-jpg" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/raw-to-jpg"),
};

const FORMATS = [
  { ext: "NEF", brand: "Nikon", slug: "nef-to-jpg", cameras: "D850, D7500, Z6, Z8, Z9" },
  { ext: "CR2", brand: "Canon", slug: "cr2-to-jpg", cameras: "EOS 5D, 6D, 7D, 80D, Rebel" },
  { ext: "ARW", brand: "Sony", slug: "arw-to-jpg", cameras: "A7 series, A6000 series, A1, RX100" },
  { ext: "DNG", brand: "Adobe / phones", slug: "dng-to-jpg", cameras: "iPhone ProRAW, Pixel, Leica, Pentax, DJI" },
  { ext: "RAF", brand: "Fujifilm", slug: "raf-to-jpg", cameras: "X-T, X-S, X100, GFX" },
  { ext: "ORF", brand: "Olympus / OM System", slug: "orf-to-jpg", cameras: "OM-D E-M1, E-M10, PEN, OM-1" },
];

const FAQ_ITEMS = [
  { q: "What is a RAW file?", a: "A RAW file is the unprocessed data from a camera's sensor. It keeps more detail and dynamic range than a JPG, but every brand uses its own format and most apps, websites and phones can't open them." },
  { q: "Which RAW formats does this converter support?", a: "Nikon NEF, Canon CR2, Sony ARW, Adobe DNG (including iPhone ProRAW), Fujifilm RAF and Olympus / OM System ORF. Drop any of them here and we detect the format automatically." },
  { q: "Does it support Canon CR3?", a: "Not yet. CR3 is used by newer Canon cameras such as the R5, R6 and R50. For now, convert CR3 to DNG with Adobe's free DNG Converter, then upload the DNG here." },
  { q: "Will the JPG be full resolution?", a: "Yes, with Full resolution switched on: it decodes the camera's sensor data in your browser, taking about 10 seconds for most cameras and 20–30 seconds for Fujifilm. With it off, you get the preview image stored in the RAW file instantly. That preview is full size for Nikon, Canon and iPhone ProRAW, but smaller for Fujifilm and Olympus, and only about 1616 × 1080 for Sony." },
  { q: "Do I need Lightroom or Photoshop?", a: "No. Everything runs in your browser, so your RAW files are never uploaded. There's nothing to install and no account to create." },
  { q: "Can I convert JPG to RAW?", a: "A JPG can't become a true RAW file, because the extra sensor data is gone. Our JPG to RAW tool converts it to lossless TIFF instead, which is the closest equivalent for editing." },
];

export default function RawToJpgPage() {
  return (
    <>
      <JsonLd data={toolJsonLd({ slug: "raw-to-jpg", name: "RAW to JPG Converter", description: DESCRIPTION, faq: FAQ_ITEMS })} />
      <ConverterTool
        title="RAW to JPG converter"
        subtitle="One converter for every major camera RAW format: NEF, CR2, ARW, DNG, RAF and ORF."
        acceptExtensions={ACCEPTED_TYPES.raw}
        inputFormat="raw"
        defaultOutputFormat="jpg"
        engine="raw"
        outputFormats={["jpg", "png", "webp", "tiff"]}
      />
      <div className="max-w-2xl mx-auto px-4">
        <section className="border-t border-gray-100 pt-8 mb-8">
          <h2 className="text-sm font-medium text-gray-900 mb-4">Supported camera RAW formats</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-gray-400 uppercase tracking-wider">
                <tr>
                  <th className="py-2 pr-4 font-medium">Format</th>
                  <th className="py-2 pr-4 font-medium">Brand</th>
                  <th className="py-2 font-medium">Example cameras</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {FORMATS.map((f) => (
                  <tr key={f.ext} className="border-t border-gray-100">
                    <td className="py-2 pr-4">
                      <Link href={`/${f.slug}`} className="text-blue-600 hover:underline font-medium">
                        {f.ext} to JPG
                      </Link>
                    </td>
                    <td className="py-2 pr-4">{f.brand}</td>
                    <td className="py-2">{f.cameras}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mt-4">
            Have a JPG you want to edit without further quality loss? Try{" "}
            <Link href="/jpg-to-raw" className="text-blue-600 hover:underline">JPG to RAW (TIFF)</Link>.
          </p>
        </section>
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="raw-to-jpg" />
      </div>
    </>
  );
}
