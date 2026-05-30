/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Uncomment and set to your repo name if deploying to a subdirectory:
  // basePath: '/guohen-reader',
  // assetPrefix: '/guohen-reader',
};

export default nextConfig;
