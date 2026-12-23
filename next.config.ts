import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No host redirect here on purpose: the Vercel domain settings already send
  // www.rawconvert.com to rawconvert.com (308), and every canonical URL uses the
  // bare domain (lib/seo.ts SITE_URL). Adding a bare -> www redirect would loop.
};

export default nextConfig;
