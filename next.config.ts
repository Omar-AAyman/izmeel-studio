import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  // Allow both localhost and 127.0.0.1 for Turbopack HMR (otherwise client chunks go stale).
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  experimental: {
    // Keep gsap OUT of optimizePackageImports — tree-shaking it splits plugin instances
    // and ScrollTrigger pins silently stop working.
    optimizePackageImports: ["@react-three/drei"],
  },
};

export default withNextIntl(nextConfig);
