"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryItem = {
  _id: string;
  thumbUrl: string;
  fullUrl: string;
  caption?: string | null;
  aspectRatio: number;
};

type GalleryGridProps = {
  items: GalleryItem[];
};

type IndexedItem = {
  item: GalleryItem;
  index: number;
  ratio: number;
};

// Group photos into tight justified rows so outer edges always align flush
// and every photo keeps its natural proportions with zero awkward gaps.
function buildJustifiedRows(items: GalleryItem[]): IndexedItem[][] {
  const indexed: IndexedItem[] = items.map((item, index) => ({
    item,
    index,
    ratio: Math.min(Math.max(item.aspectRatio || 0.75, 0.58), 1.85),
  }));

  const rows: IndexedItem[][] = [];
  let currentRow: IndexedItem[] = [];
  let rowRatioSum = 0;

  for (let i = 0; i < indexed.length; i++) {
    const entry = indexed[i];
    currentRow.push(entry);
    rowRatioSum += entry.ratio;

    const remaining = indexed.length - 1 - i;
    const reachedTarget = currentRow.length >= 3 || rowRatioSum >= 2.15;

    // Avoid leaving a single orphan photo on the last row when possible
    if (reachedTarget && remaining !== 1) {
      rows.push(currentRow);
      currentRow = [];
      rowRatioSum = 0;
    }
  }

  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  return rows;
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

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

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) showPrev();
    else showNext();
  }

  if (items.length === 0) {
    return (
      <div>
        <h1 className="font-serif text-4xl font-light text-[#f3f3f1] sm:text-5xl">
          Gallery
        </h1>
        <p className="mt-10 text-sm text-[#8e8e8c]">
          Photographs will be added here soon.
        </p>
      </div>
    );
  }

  const rows = buildJustifiedRows(items);
  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-serif text-4xl font-light tracking-[-0.015em] text-[#f3f3f1] sm:text-5xl">
          Gallery
        </h1>
        <p className="text-xs text-[#7a7a78]">Click any photo to view full size</p>
      </div>

      {/* Desktop & Tablet: Tight flush-aligned justified mosaic */}
      <div className="mt-10 hidden space-y-3 md:block">
        {rows.map((row, rowIdx) => {
          const totalRatio = row.reduce((sum, entry) => sum + entry.ratio, 0);

          return (
            <div key={`row-${rowIdx}`} className="flex gap-3">
              {row.map(({ item, index, ratio }) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View photograph: ${item.caption || `Photo ${index + 1}`}`}
                  style={{
                    flexGrow: ratio,
                    flexBasis: 0,
                    aspectRatio: `${ratio}`,
                  }}
                  className="group relative overflow-hidden bg-[#111] text-left focus-visible:outline-1 focus-visible:outline-white/70"
                >
                  <Image
                    src={item.thumbUrl}
                    alt={item.caption || "Rohith Varadarajan"}
                    fill
                    sizes={`${Math.round((ratio / totalRatio) * 100)}vw`}
                    className="object-cover object-top brightness-[0.95] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100"
                  />

                  {/* Quiet hover caption scrim */}
                  {item.caption && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pt-12 pb-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <p className="text-xs leading-relaxed text-[#f3f3f1]">
                        {item.caption}
                      </p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {/* Mobile: Clean natural-ratio stack with subtle captions */}
      <div className="mt-10 space-y-8 md:hidden">
        {items.map((item, index) => (
          <figure key={item._id}>
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View photograph: ${item.caption || `Photo ${index + 1}`}`}
              style={{
                aspectRatio: `${Math.min(Math.max(item.aspectRatio || 0.75, 0.65), 1.6)}`,
              }}
              className="relative block w-full overflow-hidden bg-[#111]"
            >
              <Image
                src={item.thumbUrl}
                alt={item.caption || "Rohith Varadarajan"}
                fill
                sizes="100vw"
                className="object-cover object-top"
              />
            </button>

            {item.caption && (
              <figcaption className="mt-2.5 text-xs leading-relaxed text-[#8e8e8c]">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Full-Screen Portal Lightbox with swipe & thumbnail strip */}
      {activeItem &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060606]/97 p-5 backdrop-blur-sm sm:p-10"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[94vh] w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="mb-4 flex w-full items-center justify-between text-xs text-[#8e8e8c]">
                <span className="tabular-nums">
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

              <div className="relative h-[64vh] w-full bg-[#060606] sm:h-[68vh]">
                <Image
                  key={activeItem._id}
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

              {items.length > 1 && (
                <div className="no-scrollbar mt-5 flex max-w-full gap-2 overflow-x-auto pb-1">
                  {items.map((thumb, idx) => {
                    const isCurrent = idx === lightboxIndex;
                    return (
                      <button
                        key={thumb._id}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Jump to photograph ${idx + 1}`}
                        className={`relative h-12 w-10 shrink-0 overflow-hidden transition-opacity ${
                          isCurrent
                            ? "opacity-100 ring-1 ring-[#f3f3f1]"
                            : "opacity-30 hover:opacity-70"
                        }`}
                      >
                        <Image
                          src={thumb.thumbUrl}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
