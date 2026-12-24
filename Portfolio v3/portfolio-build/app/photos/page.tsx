import type { Metadata } from "next";
import Link from "next/link";
import PhotoGallery from "@/components/PhotoGallery";
import {
  ALL_PHOTOS,
  INSTAGRAM_PROFILE_URL,
  PHOTO_COLLECTIONS,
  PHOTO_PAGE_DESCRIPTION,
  PHOTO_PAGE_OG_IMAGE,
  PHOTO_PAGE_TITLE,
  PHOTOS_PATH,
  PHOTOS_URL,
} from "@/lib/photos";
import { PHOTOS_PAGE_JSON_LD } from "@/lib/schema";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: PHOTO_PAGE_TITLE,
  },
  description: PHOTO_PAGE_DESCRIPTION,
  alternates: {
    canonical: PHOTOS_PATH,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: PHOTOS_URL,
    title: PHOTO_PAGE_TITLE,
    description: PHOTO_PAGE_DESCRIPTION,
    images: [
      {
        url: PHOTO_PAGE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Prashant Bairagi on a terrace above green fields at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@PrashantOmBairagi",
    title: PHOTO_PAGE_TITLE,
    description: PHOTO_PAGE_DESCRIPTION,
    images: [PHOTO_PAGE_OG_IMAGE],
  },
};

export default function PhotosPage() {
  return (
    <main id="main" className="surface-canvas min-h-dvh">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PHOTOS_PAGE_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <header className="border-b border-line">
        <div className="shell flex min-h-16 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Prashant Bairagi, back to portfolio"
            className="inline-flex min-h-11 shrink-0 items-center"
          >
            <span className="bg-flag px-1.5 py-0.5 font-display text-[13px] font-bold uppercase leading-none tracking-[0.12em] text-flag-ink">
              Prashant Bairagi
            </span>
          </Link>

          <nav
            aria-label="Photo archive navigation"
            className="flex items-center gap-4 sm:gap-6"
          >
            <Link
              href="/"
              className="inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-fg"
            >
              Portfolio
            </Link>
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-fg"
            >
              Instagram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </header>

      <section
        aria-labelledby="photos-heading"
        className="shell pb-10 pt-12 sm:pb-14 sm:pt-16"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="label flex items-center gap-2">
              <span className="tick shrink-0" aria-hidden="true" />
              Photo archive / 2022–2026
            </p>
            <h1
              id="photos-heading"
              className="display mt-4 max-w-[13ch] text-[2.9rem] text-fg sm:text-[4rem] lg:text-[4.9rem]"
            >
              Photos of Prashant Bairagi.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-[46ch] text-[15px] leading-[1.7] text-muted sm:text-[16px]">
              Portraits, school memories, and a Himalayan road trip, pulled
              from Instagram and kept here as a permanent archive. Tap any
              frame to open it full size.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
              {ALL_PHOTOS.length} frames / {PHOTO_COLLECTIONS.length} collections
            </p>
          </div>
        </div>
      </section>

      <PhotoGallery collections={PHOTO_COLLECTIONS} />

      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Prashant Bairagi · Photo archive
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-fg"
            >
              More on Instagram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-fg"
            >
              Back to portfolio
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
