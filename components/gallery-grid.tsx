"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryItem = {
  _id: string;
  thumbUrl: string;
  fullUrl: string;
  caption?: string | null;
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
      <p className="py-12 text-sm text-[#8e8e8c]">
        Photographs will be added here soon.
      </p>
    );
  }

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <figure key={item._id} className="group">
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View photograph: ${item.caption || `Image ${index + 1}`}`}
              className="photo-blend-soft block aspect-[4/5] w-full focus-visible:outline-1 focus-visible:outline-white/50"
            >
              <Image
                src={item.thumbUrl}
                alt={item.caption || "Rohith Varadarajan"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top brightness-[0.96] transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-100"
              />
            </button>

            {item.caption && (
              <figcaption className="mt-3 text-sm leading-relaxed text-[#8e8e8c]">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Pure Monochrome Darkroom Portal Lightbox */}
      {activeItem &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060606]/96 p-5 backdrop-blur-sm sm:p-10"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex w-full items-center justify-between text-xs text-[#8e8e8c]">
                <span>
                  {lightboxIndex + 1} of {items.length}
                </span>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photograph viewer"
                  className="transition-colors hover:text-[#f3f3f1]"
                >
                  Close ×
                </button>
              </div>

              <div className="relative h-[70vh] w-full bg-[#0a0a0a]">
                <Image
                  src={activeItem.fullUrl}
                  alt={activeItem.caption || "Rohith Varadarajan"}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="mt-5 flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-2xl text-sm text-[#c6c6c4]">
                  {activeItem.caption || "Rohith Varadarajan"}
                </p>

                {items.length > 1 && (
                  <div className="flex shrink-0 items-center gap-6 text-xs text-[#8e8e8c]">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="transition-colors hover:text-[#f3f3f1]"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="transition-colors hover:text-[#f3f3f1]"
                    >
                      Next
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
