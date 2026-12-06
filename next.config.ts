import type { NextConfig } from "next";

/* Static export: the site builds to plain HTML in /out and runs on any static host
   (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
   For a GitHub Pages project site, set NEXT_PUBLIC_BASE_PATH=/repo-name at build time. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
