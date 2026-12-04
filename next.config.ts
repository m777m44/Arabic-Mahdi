import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(isGitHubPages
    ? { basePath: "/Arabic-Mahdi", assetPrefix: "/Arabic-Mahdi" }
    : {}),
};

export default nextConfig;
