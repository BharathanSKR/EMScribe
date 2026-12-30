import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Everything runs in the browser: `next build` writes a static site to out/.
  output: "export",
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
