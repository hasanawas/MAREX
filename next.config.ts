import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a fully static site into ./out for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is the sub-path the site is served from, e.g. "/MAREX".
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  basePath: basePath || undefined,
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
