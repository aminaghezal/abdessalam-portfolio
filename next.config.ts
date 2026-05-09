import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Allow Picsum (placeholder source) and Unsplash if you decide to swap.
    // When Abdessalam ships real images, host them in /public/images
    // and you can drop these remotePatterns entirely.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
