import type { MetadataRoute } from "next";
import { SITE_CANONICAL_URL, SITE_LAST_MODIFIED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CANONICAL_URL,
      lastModified: SITE_LAST_MODIFIED,
    },
  ];
}
