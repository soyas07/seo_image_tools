import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These packages use native binaries and must NOT be bundled by webpack/turbopack.
  // In Next.js 15+ this is a top-level key (not under experimental).
  serverExternalPackages: ["sharp", "heic-convert"],
};

export default nextConfig;
