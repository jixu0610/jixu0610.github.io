import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Uncomment if deploying to a subdirectory (e.g. https://user.github.io/repo-name):
  // basePath: '/guohen-reader',
  // assetPrefix: '/guohen-reader',
};

export default nextConfig;
