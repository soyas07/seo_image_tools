import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://www.rawconvert.com/sitemap.xml",
    host: "https://www.rawconvert.com",
  };
}
