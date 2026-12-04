import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "1";
const basePath = isGitHubPages ? "/Arabic-Mahdi" : "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isGitHubPages
    ? { basePath: "/Arabic-Mahdi", assetPrefix: "/Arabic-Mahdi" }
    : {}),
};

export default nextConfig;
