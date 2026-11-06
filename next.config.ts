import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Classic rendering: every page is rendered fresh on request when needed.
  // This keeps login, leaderboard and AI pages simple to reason about.
  cacheComponents: false,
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
