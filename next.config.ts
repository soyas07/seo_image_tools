import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These packages use native binaries and must NOT be bundled by webpack/turbopack.
  // In Next.js 15+ this is a top-level key (not under experimental).
  serverExternalPackages: ["sharp", "heic-convert"],

  // No host redirect here on purpose: the Vercel domain settings already send
  // rawconvert.com to www.rawconvert.com, and every canonical URL uses www
  // (lib/seo.ts SITE_URL). Adding a www -> bare redirect would loop.
};

export default nextConfig;
