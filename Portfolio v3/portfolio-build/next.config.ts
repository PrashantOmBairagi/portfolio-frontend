import type { NextConfig } from "next";

const CANONICAL_SITE = "https://www.prashantbairagi.tech";

/**
 * Vercel aliases that must never serve a second indexable copy of the site.
 *
 * `prashant-bairagi-portfolio.vercel.app` is this project's generated alias.
 * `portfolio-frontend.vercel.app` is an older deployment; this rule only helps
 * if that host is ever pointed at this project. The old Vercel project still
 * has to be deleted or redirected in its own dashboard.
 */
const VERCEL_ALIASES = [
  "prashant-bairagi-portfolio.vercel.app",
  "portfolio-frontend.vercel.app",
];

const isVercelPreview =
  process.env.VERCEL_ENV !== undefined &&
  process.env.VERCEL_ENV !== "production";

const nextConfig: NextConfig = {
  async redirects() {
    return VERCEL_ALIASES.map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${CANONICAL_SITE}/:path*`,
      permanent: true,
    }));
  },

  async headers() {
    if (!isVercelPreview) return [];

    // Preview deployments must never compete with the canonical site.
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
