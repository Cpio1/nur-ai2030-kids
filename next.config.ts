import type { NextConfig } from "next";

/**
 * Base path for GitHub Pages project sites (e.g. "/repo-name").
 * Leave empty for Vercel, a custom domain or a user/organization site.
 * The GitHub Actions workflow sets it automatically.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
