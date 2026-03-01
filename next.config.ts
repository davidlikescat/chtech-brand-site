import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https' as const,
        hostname: '*.cafe24.com',
      },
      {
        protocol: 'https' as const,
        hostname: '*.cafe24img.com',
      },
    ],
  },
};

export default nextConfig;
