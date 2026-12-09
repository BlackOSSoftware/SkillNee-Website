import type { NextConfig } from "next";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";
const apiOrigin = apiBaseUrl.replace(/\/api\/v1\/?$/, "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      { source: "/sitemap.xml", destination: `${apiOrigin}/sitemap.xml` },
      { source: "/robots.txt", destination: `${apiOrigin}/robots.txt` },
    ];
  },
};

export default nextConfig;
