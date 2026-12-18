import type { NextConfig } from "next";

/**
 * GitHub Pages deploy (`.github/workflows/pages.yml`) sets
 * GITHUB_PAGES_DEPLOY=true: Pages serves static files only, so that build
 * switches to a static export under the project subpath. Every other build
 * (local dev, Vercel production) keeps the server/dynamic configuration.
 */
const isPagesDeploy = process.env.GITHUB_PAGES_DEPLOY === "true";

const nextConfig: NextConfig = {
  // Cache Components are unsupported with static export. The Pages build
  // disables them here and the workflow strips the layout's
  // `export const instant` line (which requires Cache Components) for
  // that build only; the committed layout keeps it for server builds.
  cacheComponents: !isPagesDeploy,
  partialPrefetching: !isPagesDeploy,

  ...(isPagesDeploy
    ? {
        output: "export",
        basePath: "/AetherAutoTrade",
        trailingSlash: true,
      }
    : {
        output: "standalone",
      }),

  // Production optimizations
  poweredByHeader: false,
  compress: true,

  // Image optimization (static export has no image server: unoptimized)
  images: isPagesDeploy
    ? { unoptimized: true }
    : {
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
  // Redirects/headers need a server, so the static Pages export skips them.
  async redirects() {
    if (isPagesDeploy) return [];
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
    if (isPagesDeploy) return [];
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
