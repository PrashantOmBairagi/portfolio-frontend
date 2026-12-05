# Prashant Bairagi — Portfolio

Personal portfolio for Prashant Bairagi, a Java & Spring Boot backend engineer.
The current site is a Next.js App Router application with an editorial interface,
a live API console, and a production case study for Kharcha Pani.

**Live:** [https://www.prashantbairagi.tech/](https://www.prashantbairagi.tech/)

## Highlights

- **Live API console** — calls the public `/api/public-info` endpoint and traces
  the request across six hops: device → modem → DNS → AWS VPC → Nginx → Spring
  Boot. The packet is intentionally slowed down; the reported latency is the
  real round trip.
- **Production case study** — Kharcha Pani, a Spring Boot backend with 40+ active
  users, stateless JWT auth, PostgreSQL, Docker, and 20+ REST endpoints.
- **Editorial UI** — a custom type system, responsive layout, reduced-motion
  support, a keyboard-accessible console, and JSON syntax highlighting.
- **SEO** — canonical `www` host, sitemap, robots, Open Graph image, and JSON-LD.

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- Motion
- Phosphor Icons

## Repository Layout

| Path | Description |
| --- | --- |
| `Portfolio v3/portfolio-build/` | Active Next.js application |
| `Portfolio v1/` | Archived static HTML/CSS version |
| `Portfolio v2/` | Archived static HTML/CSS version |

The app lives in a subdirectory so the earlier iterations stay available for
reference. The Vercel project uses `Portfolio v3/portfolio-build` as its Root
Directory.

## Getting Started

```bash
cd "Portfolio v3/portfolio-build"
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the JSON highlighting tests |

## API Routes

- `GET /api/public-info` — proxies the live Kharcha Pani Spring Boot service
  metadata; used by the hero console.
- `POST /api/contact` — contact form handler.

## Deployment

Deployed on Vercel from `main`. The canonical host is
`https://www.prashantbairagi.tech/`; the apex domain and Vercel aliases redirect
to it permanently, and preview deployments are marked `noindex`.

## Author

Prashant Bairagi — [GitHub](https://github.com/PrashantOmBairagi) ·
[LinkedIn](https://www.linkedin.com/in/prashant-bairagi-kmlpr/) ·
[LeetCode](https://leetcode.com/u/prashantbairagi2018/)
