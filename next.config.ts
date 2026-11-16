import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /** Addresses from the old WordPress site, sent permanently to their new pages so search rankings carry over. */
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/faqs", destination: "/#faq", permanent: true },
      { source: "/pricing-packages", destination: "/#pricing", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
