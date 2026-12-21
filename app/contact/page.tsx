import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageOpenGraph } from "@/lib/seo";

const TITLE = "Contact";
const DESCRIPTION = "Contact RawConvert with questions, bug reports or format requests.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.rawconvert.com/contact" },
  openGraph: pageOpenGraph(`${TITLE} | RawConvert`, DESCRIPTION, "/contact"),
};

export default function ContactPage() {
  return (
    <InfoPage title="Contact us">
      <p>
        Questions, bug reports and format requests are all welcome. Email us at{" "}
        <a href="mailto:hello@rawconvert.com">hello@rawconvert.com</a>.
      </p>

      <h2>Reporting a file that won&apos;t convert</h2>
      <p>It helps if you tell us:</p>
      <ul>
        <li>the camera or phone the file came from;</li>
        <li>the tool you used and the error message you saw;</li>
        <li>your browser and device (for example Chrome on Windows, Safari on iPhone).</li>
      </ul>
      <p>
        Please don&apos;t send us private photos. If we need a sample file to fix a problem, we&apos;ll ask.
      </p>

      <h2>Before you write</h2>
      <p>
        Many common questions are answered in the FAQs on each tool page, for example{" "}
        <Link href="/raw-to-jpg">RAW to JPG</Link> and <Link href="/heic-to-jpg">HEIC to JPG</Link>. For how we
        handle files, see the <Link href="/privacy">privacy policy</Link>.
      </p>
    </InfoPage>
  );
}
