import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // allow local public folder images without domain config
  },
};

export default nextConfig;
