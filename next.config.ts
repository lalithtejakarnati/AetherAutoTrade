import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  // Production optimizations
  poweredByHeader: false,
  compress: true,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },

  // Single-page site: retired multi-page URLs permanently redirect to
  // their section anchors on /. (Fragments are client-side; the server
  // redirect lands on / and the browser applies the anchor.)
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/vehicles", destination: "/#vehicles", permanent: true },
      { source: "/vehicles/:id", destination: "/#vehicles", permanent: true },
      { source: "/import-export", destination: "/#services", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },

  // Security headers (supplement middleware)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
    ];
  },

  // Experimental features
  experimental: {
    // Optimize package imports
    optimizePackageImports: ["lucide-react", "@react-three/drei", "gsap"],
  },
};

export default nextConfig;
