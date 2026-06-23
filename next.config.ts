import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow optimised remote images from common free stock photo CDNs.
    // If you later host your own photos under /public, no remote config is needed.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
