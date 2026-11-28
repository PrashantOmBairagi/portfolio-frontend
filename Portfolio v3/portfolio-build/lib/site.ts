export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.prashantbairagi.tech"
).replace(/\/$/, "");

export const SITE_NAME = "Prashant Bairagi";

export const SITE_TITLE = "Prashant Bairagi — Java Backend Engineer";

export const SITE_DESCRIPTION =
  "Java & Spring Boot backend engineer. Building stateless JWT-secured REST APIs, containerized with Docker, deployed to AWS EC2, serving real users in production.";

/**
 * Update this when the page's main content changes. Google ignores
 * `<lastmod>` when it looks auto-generated on every request.
 */
export const SITE_LAST_MODIFIED = new Date("2026-11-27T00:00:00.000Z");
