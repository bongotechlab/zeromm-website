import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 produces a fully static build in `out/` (used for the
 * hosted preview). The default build is a normal Next.js server build with
 * on-the-fly image optimisation.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true } : {}),
  // Optional sub-path hosting (e.g. NEXT_BASE_PATH=/studio).
  ...(process.env.NEXT_BASE_PATH ? { basePath: process.env.NEXT_BASE_PATH } : {}),
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
  },
  poweredByHeader: false,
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
