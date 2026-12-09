/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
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
  images: {
    qualities: [25, 50, 75, 80, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mtrxjkecaxnjjpuqsghp.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
/*
Error: Image Optimization using Next.js default loader is not compatible with `next export`

This error means that you're using Next.js static export (output: "export") together with the default Next.js image optimization feature.

Next.js normally optimizes images on the server. However, when you export your application as static HTML, there is no Next.js server available to perform that optimization.
Solution 1: Disable image optimization:
const nextConfig = {
  output: "export",

  images: {
    unoptimized: true,
  },
};

Solution 2: Use a custom image loader

*/
