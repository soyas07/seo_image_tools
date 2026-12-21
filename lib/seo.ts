import type { FAQItem } from "@/components/FAQ";

export const SITE_URL = "https://www.rawconvert.com";
export const SITE_NAME = "RawConvert";

interface ToolSchemaInput {
  slug: string;
  name: string;
  description: string;
  faq?: FAQItem[];
}

/**
 * Structured data for a tool page: the tool itself (WebApplication),
 * a breadcrumb trail, and the page's FAQ so Google can read every answer.
 */
export function toolJsonLd({ slug, name, description, faq }: ToolSchemaInput) {
  const url = `${SITE_URL}/${slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebApplication",
      "@id": `${url}#app`,
      name,
      url,
      description,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any (runs in the browser)",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ];

  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/**
 * Next.js replaces (doesn't merge) a parent's `openGraph` when a page sets its
 * own, so every page spreads these in to keep the image and site name.
 */
export const OG_DEFAULTS = {
  type: "website" as const,
  locale: "en_US",
  siteName: SITE_NAME,
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "RawConvert — free online RAW and image converter" }],
};

/** Open Graph block for a page: shared defaults plus this page's title, description and URL. */
export function pageOpenGraph(title: string, description: string, path: string) {
  return { ...OG_DEFAULTS, title, description, url: `${SITE_URL}${path}` };
}
