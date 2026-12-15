/**
 * Canonical production origin. Do not make this environment-dependent:
 * previews and alternate hosts redirect or noindex, so every canonical
 * signal must always point at the www host.
 */
export const SITE_URL = "https://www.prashantbairagi.tech";

/** Canonical home URL (trailing slash included). */
export const SITE_CANONICAL_URL = `${SITE_URL}/`;

export const SITE_NAME = "Prashant Bairagi";

export const SITE_TITLE = "Prashant Bairagi — Java Backend Engineer";

export const SITE_DESCRIPTION =
  "Java & Spring Boot backend engineer. Building stateless JWT-secured REST APIs, containerized with Docker, deployed to AWS EC2, serving real users in production.";

/**
 * Update this when the page's main content changes. Google ignores
 * `<lastmod>` when it looks auto-generated on every request.
 */
export const SITE_LAST_MODIFIED = new Date("2026-12-04T00:00:00.000Z");
