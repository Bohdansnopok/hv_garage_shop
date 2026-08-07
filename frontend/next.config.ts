import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Allows CI/design checks to build separately while the dev server owns .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
