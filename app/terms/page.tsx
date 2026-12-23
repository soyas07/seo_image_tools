import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageOpenGraph } from "@/lib/seo";

const TITLE = "Terms of Use";
const DESCRIPTION = "The terms for using RawConvert's free online RAW and image converter.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://rawconvert.com/terms" },
  openGraph: pageOpenGraph(`${TITLE} | RawConvert`, DESCRIPTION, "/terms"),
};

export default function TermsPage() {
  return (
    <InfoPage title="Terms of use" updated="24 December 2026">
      <p>
        By using RawConvert (rawconvert.com) you agree to these terms. If you don&apos;t agree, please don&apos;t use
        the site.
      </p>

      <h2>The service</h2>
      <p>
        RawConvert provides free tools for converting and resizing images. You don&apos;t need an account. We may
        change, add or remove tools at any time, and the service may sometimes be unavailable.
      </p>

      <h2>Your files</h2>
      <p>
        You keep all rights to the files you convert. Only convert files that you own or have permission to use. How
        we handle your files is described in our <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>Acceptable use</h2>
      <p>Please don&apos;t:</p>
      <ul>
        <li>use the service for anything illegal, or to process content you have no right to use;</li>
        <li>try to disrupt, overload or break the site, or get around its limits;</li>
        <li>use automated scripts to send large numbers of requests to the site.</li>
      </ul>

      <h2>No warranty</h2>
      <p>
        RawConvert is provided free and &ldquo;as is&rdquo;, without warranties of any kind. We do our best to make
        conversions accurate, but we can&apos;t guarantee that every file will convert, or that the output will be
        exactly what you expect. Always keep your original files.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent the law allows, we aren&apos;t liable for any loss or damage arising from your use of the site,
        including lost or damaged files or data.
      </p>

      <h2>Third-party software</h2>
      <p>
        Full resolution RAW decoding uses{" "}
        <a href="https://www.libraw.org/" rel="noopener noreferrer" target="_blank">
          LibRaw
        </a>
        , licensed under the GNU LGPL 2.1 and CDDL 1.0. HEIC decoding uses{" "}
        <a href="https://github.com/strukturag/libheif" rel="noopener noreferrer" target="_blank">
          libheif
        </a>{" "}
        (via libheif-js, GNU LGPL 3.0). WebP encoding in browsers that can&apos;t write WebP uses{" "}
        <a href="https://chromium.googlesource.com/webm/libwebp" rel="noopener noreferrer" target="_blank">
          libwebp
        </a>{" "}
        (BSD licence, via jSquash, Apache 2.0). TIFF decoding uses{" "}
        <a href="https://github.com/photopea/UTIF.js" rel="noopener noreferrer" target="_blank">
          UTIF.js
        </a>{" "}
        (MIT licence).
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows when they last changed.</p>

      <h2>Contact</h2>
      <p>
        Email <a href="mailto:hello@rawconvert.com">hello@rawconvert.com</a>.
      </p>
    </InfoPage>
  );
}
