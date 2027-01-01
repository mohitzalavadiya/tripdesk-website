import type { NextConfig } from "next";

const STATIC_ASSET_CACHE = [
  {
    key: "Cache-Control",
    value: "public, max-age=2592000, stale-while-revalidate=31536000",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    qualities: [60, 75],
  },
  async headers() {
    return [
      { source: "/images/:path*", headers: STATIC_ASSET_CACHE },
      { source: "/logo.svg", headers: STATIC_ASSET_CACHE },
      { source: "/logo.png", headers: STATIC_ASSET_CACHE },
      { source: "/logo-mark.svg", headers: STATIC_ASSET_CACHE },
      { source: "/logo-mark.png", headers: STATIC_ASSET_CACHE },
      { source: "/favicon.ico", headers: STATIC_ASSET_CACHE },
    ];
  },
};

export default nextConfig;
