import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // wtf we need to allow remote ? for pfp
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
};

export default nextConfig;
