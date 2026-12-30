import type { NextConfig } from "next";

const backendUrl = (process.env.API_BACKEND_URL || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: false,
  async rewrites() {
    if (!backendUrl) {
      return [];
    }
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
