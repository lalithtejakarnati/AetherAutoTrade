/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aetherautotrade.com",
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ["/server-sitemap.xml"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    additionalSitemaps: [
      "https://aetherautotrade.com/sitemap.xml",
    ],
  },
  transform: async (config, path) => {
    const priorityMap: Record<string, number> = {
      "/": 1.0,
      "/about": 0.8,
      "/vehicles": 0.9,
      "/contact": 0.7,
      "/import-export": 0.8,
    };

    const changeFreqMap: Record<string, string> = {
      "/": "weekly",
      "/about": "monthly",
      "/vehicles": "daily",
      "/contact": "monthly",
      "/import-export": "weekly",
    };

    return {
      loc: path,
      changefreq: changeFreqMap[path] || "weekly",
      priority: priorityMap[path] || 0.5,
      lastmod: new Date().toISOString(),
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  additionalPaths: async () => [
    {
      loc: "/vehicles/sample-vehicle",
      changefreq: "daily",
      priority: 0.7,
      lastmod: new Date().toISOString(),
    },
  ],
};