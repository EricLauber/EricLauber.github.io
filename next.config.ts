import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages: `next build` writes plain HTML, CSS and
  // JS to `out/`, with no Node server needed to run the site.
  output: 'export',
  // The image optimizer needs a server, so images are served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
