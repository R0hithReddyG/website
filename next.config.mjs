/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // GitHub Pages serves this repo under /website, local runs use the root.
  basePath: process.env.GITHUB_ACTIONS ? "/website" : "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
