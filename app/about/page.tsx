import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageOpenGraph } from "@/lib/seo";

const TITLE = "About RawConvert";
const DESCRIPTION =
  "RawConvert is a free online converter for camera RAW files and modern image formats. RAW files are converted in your browser, so they never leave your device.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} — Free Online RAW & Image Converter` },
  description: DESCRIPTION,
  alternates: { canonical: "https://rawconvert.com/about" },
  openGraph: pageOpenGraph(TITLE, DESCRIPTION, "/about"),
};

export default function AboutPage() {
  return (
    <InfoPage title="About RawConvert">
      <p>
        RawConvert is a free online tool for turning camera RAW files and newer image formats into images that open
        anywhere. There&apos;s no software to install, no account to create and no watermark on the result.
      </p>

      <h2>Why it exists</h2>
      <p>
        RAW files from Nikon, Canon, Sony, Fujifilm and Olympus cameras, and HEIC photos from iPhones, often
        won&apos;t open on other devices or upload to websites. Converting them usually means installing heavy editing
        software. RawConvert does the job in a browser tab in seconds.
      </p>

      <h2>How it works</h2>
      <ul>
        <li>
          <strong>Everything is converted in your browser.</strong> Nothing is uploaded, so there&apos;s no upload
          limit to wait on and no copy of your photos on anyone&apos;s server. See the{" "}
          <Link href="/privacy">privacy policy</Link>.
        </li>
        <li>
          <strong>RAW files:</strong> by default we use the full-quality JPEG preview your camera stores inside the RAW
          file, which is instant. Turn on Full resolution to decode every pixel from the sensor data instead.
        </li>
        <li>
          <strong>Other formats</strong> (HEIC, AVIF, TIFF, WebP, PNG, BMP) are decoded by your browser, or by a small
          decoder that runs on your device when your browser can&apos;t read the format itself.
        </li>
      </ul>

      <h2>Popular tools</h2>
      <ul>
        <li><Link href="/raw-to-jpg">RAW to JPG</Link>: any supported camera RAW file</li>
        <li><Link href="/nef-to-jpg">NEF to JPG</Link>, <Link href="/cr2-to-jpg">CR2 to JPG</Link>, <Link href="/arw-to-jpg">ARW to JPG</Link>, <Link href="/dng-to-jpg">DNG to JPG</Link>, <Link href="/raf-to-jpg">RAF to JPG</Link>, <Link href="/orf-to-jpg">ORF to JPG</Link></li>
        <li><Link href="/heic-to-jpg">HEIC to JPG</Link> and <Link href="/batch-heic-to-jpg">batch HEIC to JPG</Link> for iPhone photos</li>
        <li><Link href="/jpg-to-raw">JPG to RAW (TIFF)</Link> for lossless editing</li>
        <li><Link href="/image-resize">Image resizer</Link></li>
      </ul>

      <h2>Get in touch</h2>
      <p>
        Found a file that won&apos;t convert, or want a format added? <Link href="/contact">Contact us</Link>.
      </p>
    </InfoPage>
  );
}
