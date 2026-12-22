import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These packages use native binaries and must NOT be bundled by webpack/turbopack.
  // In Next.js 15+ this is a top-level key (not under experimental).
  serverExternalPackages: ["sharp", "heic-convert"],

  // No host redirect here on purpose: the Vercel domain settings already send
  // www.rawconvert.com to rawconvert.com (308), and every canonical URL uses the
  // bare domain (lib/seo.ts SITE_URL). Adding a bare -> www redirect would loop.
};

export default nextConfig;
