"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Depth from "@/components/depth";

export type GalleryItem = {
  _id: string;
  thumbUrl: string;
  fullUrl: string;
  caption?: string | null;
  aspectRatio: number;
};

type IndexedItem = {
  item: GalleryItem;
  index: number;
  ratio: number;
};

// Pack photos into rows whose outer edges line up, keeping every photo's
// own proportions.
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

    // Don't strand a single photo on the last row if it can be avoided.
    if (reachedTarget && remaining !== 1) {
      rows.push(currentRow);
      currentRow = [];
      rowRatioSum = 0;
    }
  }

  if (currentRow.length > 0) rows.push(currentRow);

  return rows;
}

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current - 1 + items.length) % items.length
    );
  }, [items.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  function handleTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) showPrev();
    else showNext();
  }

  if (items.length === 0) {
    return <p className="text-muted">Photographs will be added here soon.</p>;
  }

  const rows = buildJustifiedRows(items);
  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      {/* Tablet and up: justified rows of prints */}
      <div className="hidden space-y-5 md:block">
        {rows.map((row, rowIndex) => {
          const totalRatio = row.reduce((sum, entry) => sum + entry.ratio, 0);

          return (
            <div key={rowIndex} className="flex gap-5">
              {row.map(({ item, index, ratio }) => (
                <Depth
                  key={item._id}
                  className="tilt"
                  style={{
                    flexGrow: ratio,
                    flexBasis: 0,
                    aspectRatio: `${ratio}`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View photograph: ${item.caption || `Photo ${index + 1}`}`}
                    className="print tilt-body tilt-shadow group relative block h-full w-full overflow-hidden bg-raised text-left"
                  >
                    <Image
                      src={item.thumbUrl}
                      alt={item.caption || "Rohith Varadarajan"}
                      fill
                      sizes={`${Math.round((ratio / totalRatio) * 100)}vw`}
                      className="object-cover object-top"
                    />

                    {item.caption && (
                      <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ebony px-5 py-3.5 text-[0.98rem] leading-snug text-ivory transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
                        {item.caption}
                      </span>
                    )}
                  </button>
                </Depth>
              ))}
            </div>
          );
        })}
      </div>

      {/* Phones: one photo per row, caption underneath */}
      <div className="space-y-10 md:hidden">
        {items.map((item, index) => (
          <figure key={item._id}>
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View photograph: ${item.caption || `Photo ${index + 1}`}`}
              style={{
                aspectRatio: `${Math.min(Math.max(item.aspectRatio || 0.75, 0.65), 1.6)}`,
              }}
              className="tilt-shadow relative block w-full overflow-hidden bg-raised"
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
              <figcaption className="mt-4 text-[1rem] leading-snug text-muted">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {activeItem &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
            className="tone-ebony fixed inset-0 z-[100] flex flex-col px-[var(--gutter)] pt-4 pb-6"
            onClick={closeLightbox}
          >
            <div
              className="flex min-h-0 flex-1 flex-col"
              onClick={(event) => event.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center justify-between">
                <span className="label tabular-nums text-muted">
                  {lightboxIndex + 1} / {items.length}
                </span>

                <button
                  type="button"
                  onClick={closeLightbox}
                  className="label py-3 transition-colors hover:text-accent"
                >
                  Close
                </button>
              </div>

              <div className="relative mt-2 min-h-0 flex-1">
                <Image
                  key={activeItem._id}
                  src={activeItem.fullUrl}
                  alt={activeItem.caption || "Rohith Varadarajan"}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  preload
                />
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[52ch] leading-snug">
                  {activeItem.caption || "Rohith Varadarajan"}
                </p>

                {items.length > 1 && (
                  <div className="flex shrink-0 items-center gap-8">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="label py-2 text-muted transition-colors hover:text-fg"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="label py-2 text-muted transition-colors hover:text-fg"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>

              {items.length > 1 && (
                <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
                  {items.map((thumb, index) => {
                    const isCurrent = index === lightboxIndex;
                    return (
                      <button
                        key={thumb._id}
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`Jump to photograph ${index + 1}`}
                        aria-current={isCurrent ? "true" : undefined}
                        className={`relative h-14 w-11 shrink-0 overflow-hidden border-b-[3px] transition-opacity ${
                          isCurrent
                            ? "border-felt opacity-100"
                            : "border-transparent opacity-40 hover:opacity-80"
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
