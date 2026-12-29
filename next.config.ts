import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Built to plain files in out/, which nginx serves: no Node process per site.
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
