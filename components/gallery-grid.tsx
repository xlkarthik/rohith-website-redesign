"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryItem = {
  _id: string;
  thumbUrl: string;
  fullUrl: string;
  caption?: string | null;
  aspectRatio?: number;
};

type GalleryGridProps = {
  items: GalleryItem[];
};

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + items.length) % items.length
    );
  }, [items.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  if (items.length === 0) {
    return (
      <div className="bg-[#121212] p-12 text-center">
        <p className="text-base font-light text-[var(--muted)]">
          Photographs will be added here soon.
        </p>
      </div>
    );
  }

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <figure
            key={item._id}
            className="group flex flex-col border border-[#1f1f1f] bg-[#121212]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View photograph: ${item.caption || `Image ${index + 1}`}`}
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0a] text-left focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <Image
                src={item.thumbUrl}
                alt={item.caption || "Rohith Varadarajan"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Lukinoff-inspired slate/noir hover veil */}
              <div className="absolute inset-0 bg-[#263238]/0 transition-colors duration-500 group-hover:bg-[#263238]/45" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="text-xs uppercase tracking-[0.2em] text-white">
                  View Full Frame
                </span>
                <span className="text-xs tabular-nums tracking-[0.18em] text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </button>

            {item.caption && (
              <figcaption className="border-t border-[#1e1e1e] px-5 py-4 text-sm font-light leading-relaxed text-[var(--muted)]">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox rendered into document.body via Portal so it always sits above SiteHeader */}
      {activeItem &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-10"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar */}
              <div className="mb-4 flex w-full items-center justify-between">
                <span className="text-xs font-light tabular-nums tracking-[0.22em] text-[var(--muted)]">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photograph viewer"
                  className="ghost-btn h-10 px-4 text-xs"
                >
                  Close
                </button>
              </div>

              {/* Image stage */}
              <div className="relative h-[68vh] w-full bg-[#0a0a0a]">
                <Image
                  src={activeItem.fullUrl}
                  alt={activeItem.caption || "Rohith Varadarajan"}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Caption & arrows */}
              <div className="mt-5 flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-2xl font-serif text-lg italic text-[#d4d4d4]">
                  {activeItem.caption || "Rohith Varadarajan"}
                </p>

                {items.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="flex h-11 w-11 items-center justify-center border border-[#333] bg-black text-[var(--muted)] transition-colors hover:border-white hover:bg-white hover:text-black"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M10.5 3.5 6 8l4.5 4.5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="flex h-11 w-11 items-center justify-center border border-[#333] bg-black text-[var(--muted)] transition-colors hover:border-white hover:bg-white hover:text-black"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M5.5 3.5 10 8l-4.5 4.5" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
