import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: 'export',
  images: { unoptimized: true },
  basePath: '/smartnest',
  assetPrefix: '/smartnest',
};

export default nextConfig;
