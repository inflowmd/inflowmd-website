import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    /**
     * Inline compiled CSS into the HTML instead of serving it as
     * render-blocking <link> requests. Lighthouse measured those two
     * stylesheets at ~450–600ms of FCP/LCP delay on throttled mobile.
     * Trade-off: slightly larger HTML, no cross-page CSS caching — the right
     * side of the trade for a marketing site this size.
     */
    inlineCss: true,
  },
  async redirects() {
    // The Vercel production aliases served the full site, so search engines and
    // AI crawlers picked them up. Send every request on those hosts to the real
    // domain, same path, permanently (308). Only these exact hosts are matched,
    // so per-deployment preview URLs keep working.
    const vercelHosts = [
      "inflowmd.vercel.app",
      "inflowmd-inflow-md.vercel.app",
      "inflowmd-git-main-inflow-md.vercel.app",
    ];
    return vercelHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://www.inflowmd.com/:path*",
      permanent: true,
    }));
  },
  async rewrites() {
    return [
      // Plan builder preview (Dec 2026): unlisted, direct link only. The page
      // is a standalone HTML file in public/pricing-v2 so it can be iterated on
      // without touching /pricing. Not in the nav, sitemap or any link.
      { source: "/pricing-v2", destination: "/pricing-v2/index.html" },
    ];
  },
  async headers() {
    return [
      {
        // Plan builder preview: never indexed or followed.
        source: "/pricing-v2/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/pricing-v2",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Previous homepage, kept for reference only: never indexed or followed.
        source: "/old",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Private audit page — must not be edge-cached.
        source: "/prevosti",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, max-age=0",
          },
          { key: "CDN-Cache-Control", value: "no-store" },
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
