import type { NextConfig } from "next";

const VERCEL_PRODUCTION_HOST = "prashant-bairagi-portfolio.vercel.app";
const CANONICAL_SITE = "https://www.prashantbairagi.tech";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: VERCEL_PRODUCTION_HOST }],
        destination: `${CANONICAL_SITE}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
