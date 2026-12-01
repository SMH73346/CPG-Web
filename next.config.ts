import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cloudflare Pages serves plain static files: `next build` writes them to /out
  output: 'export',

  // keep the original URLs: /about/, /packages/bronze/, ...
  trailingSlash: true,

  // no image server on static hosting; images are served as-is
  images: { unoptimized: true },

  // Old …/index.html links: Cloudflare Pages redirects them to …/ by itself
  // (Next.js redirects() don't run in a static export).
};

export default nextConfig;
