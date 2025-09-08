import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.veccteezy.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;
