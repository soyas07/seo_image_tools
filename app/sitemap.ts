import { MetadataRoute } from "next";
import { TOOLS } from "@/lib/utils";
import { SITE_URL } from "@/lib/seo";

// Bump this when page content actually changes. A lastModified that changes on
// every build tells Google nothing and it learns to ignore it.
const LAST_UPDATED = new Date("2026-12-21");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...TOOLS.map((tool) => ({
      url: `${SITE_URL}/${tool.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: tool.badge === "popular" ? 0.9 : 0.8,
    })),
  ];
}
