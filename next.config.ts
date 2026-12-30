import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // بعيد عن زرار الواتساب وقت التطوير
  devIndicators: { position: "bottom-right" },
  cacheComponents: true,
  partialPrefetching: true,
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
