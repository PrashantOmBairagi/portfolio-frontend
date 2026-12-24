"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowSquareOut, X } from "@phosphor-icons/react";
import type { PhotoCollection } from "@/lib/photos";

interface Selection {
  collectionIndex: number;
  photoIndex: number;
}

export default function PhotoGallery({
  collections,
}: {
  collections: PhotoCollection[];
}) {
  const [selected, setSelected] = useState<Selection | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  const openPhoto = (
    collectionIndex: number,
    photoIndex: number,
    trigger: HTMLButtonElement,
  ) => {
    triggerRef.current = trigger;
    setSelected({ collectionIndex, photoIndex });
  };

  const closePhoto = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closePhoto();
  };

  const stepPhoto = (delta: number) => {
    setSelected((current) => {
      if (!current) return current;
      const collection = collections[current.collectionIndex];
      const count = collection.photos.length;
      return {
        ...current,
        photoIndex: (current.photoIndex + delta + count) % count,
      };
    });
  };

  const activeCollection =
    selected !== null ? collections[selected.collectionIndex] : null;
  const activePhoto =
    selected !== null && activeCollection
      ? activeCollection.photos[selected.photoIndex]
      : null;

  return (
    <>
      {collections.map((collection, collectionIndex) => {
        const multi = collection.photos.length > 1;

        return (
          <section
            key={collection.id}
            id={collection.id}
            aria-labelledby={`${collection.id}-title`}
            className="shell border-t border-line py-10 sm:py-12"
          >
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
              <header className="lg:col-span-3">
                <p className="label flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="tick shrink-0" aria-hidden="true" />
                  <span>{collection.index} /</span>
                  <span>{collection.meta}</span>
                </p>
                <h2
                  id={`${collection.id}-title`}
                  className="mt-3 font-display text-[1.9rem] leading-[1.03] tracking-[-0.03em] text-fg sm:text-[2.15rem]"
                >
                  {collection.title}
                </h2>
                <p className="mt-3 max-w-[36ch] text-[14.5px] leading-[1.7] text-muted">
                  {collection.description}
                </p>
              </header>

              <div
                className={
                  multi
                    ? "min-w-0 columns-1 gap-5 sm:columns-2 lg:col-span-9"
                    : "min-w-0 max-w-[640px] lg:col-span-9"
                }
              >
                {collection.photos.map((photo, photoIndex) => (
                  <figure
                    key={photo.id}
                    className={multi ? "mb-7 break-inside-avoid" : undefined}
                  >
                    <button
                      type="button"
                      onClick={(event) =>
                        openPhoto(collectionIndex, photoIndex, event.currentTarget)
                      }
                      aria-label={`Open larger view: ${photo.alt}`}
                      className="group block w-full cursor-zoom-in overflow-hidden rounded-plate border border-line bg-panel transition-colors duration-150 hover:border-line-strong"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes={
                          multi
                            ? "(min-width: 1024px) 430px, (min-width: 640px) 44vw, 92vw"
                            : "(min-width: 1024px) 640px, 92vw"
                        }
                        className="h-auto w-full"
                      />
                    </button>

                    <figcaption className="mt-2.5 pr-1">
                      <p className="text-[13.5px] leading-[1.65] text-muted">
                        <span className="font-medium text-fg">
                          {photo.title}.
                        </span>{" "}
                        {photo.caption}
                      </p>
                      {photo.credit && (
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          Photo: {photo.credit}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={handleDialogClick}
        aria-labelledby={activePhoto ? "photo-dialog-title" : undefined}
        aria-describedby={activePhoto ? "photo-dialog-caption" : undefined}
        className="photo-dialog fixed inset-0 z-50 m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-panel border border-line-strong bg-surface p-0 text-fg"
      >
        {activePhoto && activeCollection && selected && (
          <>
            <div className="h-[2px] w-full bg-flag" aria-hidden="true" />

            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="label">
                  {activeCollection.index} / {activeCollection.title}
                </p>
                <h2
                  id="photo-dialog-title"
                  className="mt-1 font-display text-[1.25rem] leading-tight tracking-[-0.025em] text-fg sm:text-[1.45rem]"
                >
                  {activePhoto.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closePhoto}
                aria-label="Close photo preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-input border border-line text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="bg-panel p-3 sm:p-4">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                sizes="(min-width: 1024px) 880px, 94vw"
                loading="eager"
                className="mx-auto block h-auto max-h-[60vh] w-auto max-w-full rounded-input object-contain"
              />
            </div>

            <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
              <p className="max-w-[68ch] font-sans text-[14px] leading-[1.7] text-muted">
                {activePhoto.caption}
              </p>
              {activePhoto.credit && (
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Photo: {activePhoto.credit}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
                <a
                  href={activePhoto.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors duration-150 hover:text-fg"
                >
                  <ArrowSquareOut size={13} aria-hidden="true" />
                  <span>
                    View on Instagram
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>

                {activeCollection.photos.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepPhoto(-1)}
                      aria-label="Previous photo"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-input border border-line text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                    </button>
                    <span className="tabular min-w-[52px] text-center font-mono text-[10px] tracking-[0.12em] text-muted">
                      {String(selected.photoIndex + 1).padStart(2, "0")} /{" "}
                      {String(activeCollection.photos.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepPhoto(1)}
                      aria-label="Next photo"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-input border border-line text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
                    >
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
