import type { NextConfig } from "next";

// GitHub Pages build (set by .github/workflows/pages.yml):
// a plain static site served from https://seang542.github.io/tavanh-website
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = isGitHubPages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      // GitHub Pages has no image server, so serve photos as they are
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
