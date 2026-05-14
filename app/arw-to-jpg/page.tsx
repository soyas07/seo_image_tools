import type { Metadata } from "next";
import ConverterTool from "@/components/ConverterTool";
import RelatedTools from "@/components/RelatedTools";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "ARW to JPG Converter — Free Sony RAW Converter Online",
  description: "Convert Sony ARW RAW photos to JPG free online. Full resolution output. No software needed.",
  keywords: ["arw to jpg", "sony raw to jpg", "arw to jpg online", "convert arw to jpg free"],
  alternates: { canonical: "https://rawconvert.com/arw-to-jpg" },
};

const FAQ_ITEMS = [
  { q: "What is an ARW file?", a: "ARW (Alpha RAW) is Sony's RAW format used in Alpha, RX, and ZV series cameras. It stores uncompressed sensor data for professional editing." },
  { q: "Which Sony cameras use ARW?", a: "All Sony Alpha mirrorless cameras (A7, A7R, A7S, A9 series), RX100, RX10, A6000 series, and ZV cameras produce ARW files." },
  { q: "Will I lose image quality?", a: "At 90% quality our default — converted JPGs are visually lossless for most purposes. Use 95–100% for large print jobs." },
];

export default function ArwToJpgPage() {
  return (
    <>
      <ConverterTool title="ARW to JPG converter" subtitle="Convert Sony Alpha RAW (.arw) files to shareable JPG — no editing software required." acceptExtensions={[".arw", ".ARW"]} inputFormat="arw" defaultOutputFormat="jpg" />
      <div className="max-w-2xl mx-auto px-4">
        <FAQ items={FAQ_ITEMS} />
        <RelatedTools currentSlug="arw-to-jpg" />
      </div>
    </>
  );
}
