import {
  ALL_PHOTOS,
  INSTAGRAM_PROFILE_URL,
  PHOTO_PAGE_DESCRIPTION,
  PHOTO_PAGE_TITLE,
  PHOTOS_URL,
  PERSON_PHOTOS,
} from "@/lib/photos";
import {
  SITE_CANONICAL_URL,
  SITE_LAST_MODIFIED,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const PERSON_ID = `${SITE_CANONICAL_URL}#person`;
export const PROFILE_ID = `${SITE_CANONICAL_URL}#profile`;

export const PERSON_JSON_LD = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: SITE_CANONICAL_URL,
  image: [
    `${SITE_URL}/assets/prashant-cutout.webp`,
    ...PERSON_PHOTOS.map((photo) => `${SITE_URL}${photo.src}`),
  ],
  jobTitle: "Java Backend Engineer",
  description:
    "Java & Spring Boot backend engineer building stateless JWT-secured REST APIs, containerized with Docker, deployed to AWS EC2.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jabalpur",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Jabalpur Engineering College",
  },
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "REST API",
    "Docker",
    "AWS EC2",
    "Nginx",
    "MySQL",
    "PostgreSQL",
    "JWT Authentication",
  ],
  sameAs: [
    "https://github.com/PrashantOmBairagi",
    "https://www.linkedin.com/in/prashant-bairagi-kmlpr/",
    "https://leetcode.com/u/prashantbairagi2018/",
    INSTAGRAM_PROFILE_URL,
  ],
};

export const PROFILE_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PROFILE_ID,
  url: SITE_CANONICAL_URL,
  dateModified: SITE_LAST_MODIFIED.toISOString(),
  mainEntity: PERSON_JSON_LD,
};

export const PHOTOS_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PHOTOS_URL}#page`,
      url: PHOTOS_URL,
      name: PHOTO_PAGE_TITLE,
      description: PHOTO_PAGE_DESCRIPTION,
      dateModified: SITE_LAST_MODIFIED.toISOString(),
      isPartOf: { "@id": PROFILE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": `${PHOTOS_URL}#gallery` },
      breadcrumb: { "@id": `${PHOTOS_URL}#breadcrumb` },
    },
    PERSON_JSON_LD,
    {
      "@type": "ImageGallery",
      "@id": `${PHOTOS_URL}#gallery`,
      url: PHOTOS_URL,
      name: "Prashant Bairagi — Photo Archive",
      description:
        "Portraits, travel photos, and memories of Prashant Bairagi, 2022 to 2026.",
      isPartOf: { "@id": `${PHOTOS_URL}#page` },
      about: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
      image: ALL_PHOTOS.map((photo) => {
        const imageUrl = `${SITE_URL}${photo.src}`;

        return {
          "@type": "ImageObject",
          "@id": imageUrl,
          contentUrl: imageUrl,
          url: imageUrl,
          name: photo.title,
          description: photo.alt,
          caption: photo.caption,
          width: photo.width,
          height: photo.height,
          encodingFormat: "image/webp",
          datePublished: photo.date,
          creator: photo.credit
            ? { "@type": "Person", name: photo.credit }
            : { "@id": PERSON_ID },
          copyrightHolder: photo.credit
            ? { "@type": "Person", name: photo.credit }
            : { "@id": PERSON_ID },
          creditText: photo.credit ? `Photo: ${photo.credit}` : SITE_NAME,
          isPartOf: { "@id": `${PHOTOS_URL}#gallery` },
        };
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PHOTOS_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_CANONICAL_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Photos",
          item: PHOTOS_URL,
        },
      ],
    },
  ],
};
