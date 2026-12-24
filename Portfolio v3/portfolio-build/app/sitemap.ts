import type { MetadataRoute } from "next";
import { ALL_PHOTOS, PHOTOS_URL } from "@/lib/photos";
import { SITE_CANONICAL_URL, SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CANONICAL_URL,
      lastModified: SITE_LAST_MODIFIED,
      images: [`${SITE_URL}/assets/prashant-cutout.webp`],
    },
    {
      url: PHOTOS_URL,
      lastModified: SITE_LAST_MODIFIED,
      images: ALL_PHOTOS.map((photo) => `${SITE_URL}${photo.src}`),
    },
  ];
}
