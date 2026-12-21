import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageOpenGraph } from "@/lib/seo";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How RawConvert handles your files and data. RAW conversions run in your browser; other files are converted in memory and never stored.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.rawconvert.com/privacy" },
  openGraph: pageOpenGraph(`${TITLE} | RawConvert`, DESCRIPTION, "/privacy"),
};

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy policy" updated="22 December 2026">
      <p>
        RawConvert (rawconvert.com) is a free online image converter. This page explains what happens to your files
        and what little data we collect. The short version: we never keep your images, we don&apos;t use cookies, and
        we don&apos;t sell or share anything.
      </p>

      <h2>Your files</h2>
      <p>How a file is handled depends on the tool you use.</p>
      <ul>
        <li>
          <strong>Converted in your browser (never uploaded):</strong> all camera RAW tools (
          <Link href="/raw-to-jpg">RAW to JPG</Link>, NEF, CR2, ARW, DNG, RAF and ORF), <Link href="/jpg-to-raw">JPG to RAW (TIFF)</Link>{" "}
          and <Link href="/image-to-base64">Image to Base64</Link>. Your file is read and converted by code running on
          your own device. It is never sent to us. The optional Full resolution decoder is downloaded from our site and
          also runs on your device.
        </li>
        <li>
          <strong>Converted on our server:</strong>{" "}HEIC, AVIF, TIFF, WebP, PNG and BMP conversion, batch HEIC
          conversion and image resizing. Your file is sent to our server over an encrypted (HTTPS) connection,
          converted in memory, and the result is sent straight back to you. We don&apos;t save your files to disk or
          to any storage, and nobody looks at them. They are gone as soon as the conversion finishes.
        </li>
      </ul>

      <h2>Analytics</h2>
      <p>
        We use Vercel Web Analytics to count page views. It doesn&apos;t use cookies and doesn&apos;t track you across
        other websites. It records things like the page visited, the referring site, your country, and your browser
        and device type, and reports them to us only as totals. It does not record the files you convert.
      </p>

      <h2>Hosting and server logs</h2>
      <p>
        The site is hosted by Vercel Inc. Like any web host, Vercel processes technical information needed to deliver
        the site, such as your IP address, browser type and the pages you request, and may keep it in logs for a
        limited time for security and reliability. See{" "}
        <a href="https://vercel.com/legal/privacy-policy" rel="noopener noreferrer" target="_blank">
          Vercel&apos;s privacy policy
        </a>{" "}
        for details.
      </p>

      <h2>Cookies</h2>
      <p>
        RawConvert doesn&apos;t set cookies and has no accounts or sign-in. If we ever add advertising, which may use
        cookies, we&apos;ll update this policy and ask for your consent where the law requires it.
      </p>

      <h2>Email</h2>
      <p>
        If you email us, we use your email address and message only to reply to you. We don&apos;t add you to a
        mailing list.
      </p>

      <h2>Children</h2>
      <p>RawConvert is a general-purpose tool and doesn&apos;t knowingly collect personal information from children.</p>

      <h2>Changes to this policy</h2>
      <p>
        If we change how we handle data, we&apos;ll update this page and the date at the top.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Email <a href="mailto:hello@rawconvert.com">hello@rawconvert.com</a>.
      </p>
    </InfoPage>
  );
}
