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

type ViewMode = "editorial" | "filmstrip";

type EditorialRow =
  | { kind: "wide"; item: GalleryItem; index: number }
  | {
      kind: "pair";
      left: { item: GalleryItem; index: number };
      right?: { item: GalleryItem; index: number };
      flip: boolean;
    };

function buildEditorialRows(items: GalleryItem[]): EditorialRow[] {
  const rows: EditorialRow[] = [];
  let pending: { item: GalleryItem; index: number } | null = null;
  let pairCount = 0;

  items.forEach((item, index) => {
    const isLandscape = item.aspectRatio > 1.12;

    if (isLandscape) {
      if (pending) {
        rows.push({ kind: "pair", left: pending, flip: pairCount % 2 === 1 });
        pairCount += 1;
        pending = null;
      }
      rows.push({ kind: "wide", item, index });
      return;
    }

    if (!pending) {
      pending = { item, index };
    } else {
      rows.push({
        kind: "pair",
        left: pending,
        right: { item, index },
        flip: pairCount % 2 === 1,
      });
      pairCount += 1;
      pending = null;
    }
  });

  if (pending) {
    rows.push({ kind: "pair", left: pending, flip: pairCount % 2 === 1 });
  }

  return rows;
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("editorial");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [filmIndex, setFilmIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrevLightbox = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + items.length) % items.length
    );
  }, [items.length]);
  const showNextLightbox = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % items.length
    );
  }, [items.length]);

  const showPrevFilm = useCallback(() => {
    setFilmIndex((curr) => (curr - 1 + items.length) % items.length);
  }, [items.length]);
  const showNextFilm = useCallback(() => {
    setFilmIndex((curr) => (curr + 1) % items.length);
  }, [items.length]);

  // Keyboard navigation for Lightbox and Filmstrip
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (lightboxIndex !== null) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") showPrevLightbox();
        if (e.key === "ArrowRight") showNextLightbox();
        return;
      }

      if (viewMode === "filmstrip") {
        if (e.key === "ArrowLeft") showPrevFilm();
        if (e.key === "ArrowRight") showNextFilm();
      }
    }

    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    lightboxIndex,
    viewMode,
    closeLightbox,
    showPrevLightbox,
    showNextLightbox,
    showPrevFilm,
    showNextFilm,
  ]);

  // Keep selected thumbnail centered inside the filmstrip container only
  useEffect(() => {
    if (viewMode !== "filmstrip") return;
    const container = stripRef.current;
    const activeThumb = thumbRefs.current[filmIndex];
    if (!container || !activeThumb) return;

    const targetLeft =
      activeThumb.offsetLeft -
      container.clientWidth / 2 +
      activeThumb.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [filmIndex, viewMode]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(
    e: React.TouchEvent,
    onPrev: () => void,
    onNext: () => void
  ) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) onPrev();
    else onNext();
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

  const rows = buildEditorialRows(items);
  const activeLightbox = lightboxIndex !== null ? items[lightboxIndex] : null;
  const activeFilm = items[filmIndex];

  return (
    <>
      {/* Header + quiet Editorial / Filmstrip view toggle */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-serif text-4xl font-light tracking-[-0.015em] text-[#f3f3f1] sm:text-5xl">
          Gallery
        </h1>

        <div className="flex items-center gap-6 text-[13px]">
          <button
            type="button"
            onClick={() => setViewMode("editorial")}
            aria-pressed={viewMode === "editorial"}
            className={`pb-1 transition-colors ${
              viewMode === "editorial"
                ? "border-b border-[#f3f3f1] text-[#f3f3f1]"
                : "text-[#7a7a78] hover:text-[#f3f3f1]"
            }`}
          >
            Editorial
          </button>

          <button
            type="button"
            onClick={() => setViewMode("filmstrip")}
            aria-pressed={viewMode === "filmstrip"}
            className={`pb-1 transition-colors ${
              viewMode === "filmstrip"
                ? "border-b border-[#f3f3f1] text-[#f3f3f1]"
                : "text-[#7a7a78] hover:text-[#f3f3f1]"
            }`}
          >
            Filmstrip
          </button>
        </div>
      </div>

      {/* ================================================================
          VIEW 1: EDITORIAL EXHIBITION WALL (ASYMMETRIC + FOCUS SPOTLIGHT)
         ================================================================ */}
      {viewMode === "editorial" && (
        <div
          className="mt-14 space-y-16 lg:mt-20 lg:space-y-28"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {rows.map((row, rowIdx) => {
            if (row.kind === "wide") {
              const isDimmed =
                hoveredIndex !== null && hoveredIndex !== row.index;

              return (
                <figure
                  key={row.item._id}
                  onMouseEnter={() => setHoveredIndex(row.index)}
                  className={`mx-auto max-w-[980px] transition-opacity duration-500 ${
                    isDimmed ? "lg:opacity-45" : "opacity-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(row.index)}
                    aria-label={`View photograph: ${row.item.caption || `Photo ${row.index + 1}`}`}
                    className="photo-blend-soft group block w-full focus-visible:outline-1 focus-visible:outline-white/50"
                    style={{
                      aspectRatio: `${Math.min(Math.max(row.item.aspectRatio, 1.25), 1.85)}`,
                    }}
                  >
                    <Image
                      src={row.item.thumbUrl}
                      alt={row.item.caption || "Rohith Varadarajan"}
                      fill
                      sizes="(max-width: 1024px) 100vw, 980px"
                      className="object-cover brightness-[0.95] transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-100"
                    />
                  </button>

                  {row.item.caption && (
                    <figcaption className="mt-4 max-w-xl text-sm text-[#8e8e8c]">
                      {row.item.caption}
                    </figcaption>
                  )}
                </figure>
              );
            }

            // Asymmetric staggered portrait pair (7/5 alternating with 5/7)
            const leftSpan = row.flip ? "lg:col-span-5" : "lg:col-span-7";
            const rightSpan = row.flip ? "lg:col-span-7" : "lg:col-span-5";
            const leftOffset = row.flip ? "lg:mt-24" : "";
            const rightOffset = row.flip ? "" : "lg:mt-24";

            const leftDimmed =
              hoveredIndex !== null && hoveredIndex !== row.left.index;
            const rightDimmed =
              row.right &&
              hoveredIndex !== null &&
              hoveredIndex !== row.right.index;

            return (
              <div
                key={`pair-${rowIdx}-${row.left.item._id}`}
                className="grid grid-cols-1 items-start gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-14"
              >
                <figure
                  onMouseEnter={() => setHoveredIndex(row.left.index)}
                  className={`${leftSpan} ${leftOffset} transition-opacity duration-500 ${
                    leftDimmed ? "lg:opacity-45" : "opacity-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(row.left.index)}
                    aria-label={`View photograph: ${row.left.item.caption || `Photo ${row.left.index + 1}`}`}
                    className="photo-blend-soft group block aspect-[4/5] w-full focus-visible:outline-1 focus-visible:outline-white/50"
                  >
                    <Image
                      src={row.left.item.thumbUrl}
                      alt={row.left.item.caption || "Rohith Varadarajan"}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw"
                      className="object-cover object-top brightness-[0.95] transition-all duration-700 ease-out group-hover:scale-[1.025] group-hover:brightness-100"
                    />
                  </button>

                  {row.left.item.caption && (
                    <figcaption className="mt-4 max-w-md text-sm text-[#8e8e8c]">
                      {row.left.item.caption}
                    </figcaption>
                  )}
                </figure>

                {row.right && (
                  <figure
                    onMouseEnter={() => setHoveredIndex(row.right!.index)}
                    className={`${rightSpan} ${rightOffset} transition-opacity duration-500 ${
                      rightDimmed ? "lg:opacity-45" : "opacity-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(row.right!.index)}
                      aria-label={`View photograph: ${row.right.item.caption || `Photo ${row.right.index + 1}`}`}
                      className="photo-blend-soft group block aspect-[4/5] w-full focus-visible:outline-1 focus-visible:outline-white/50"
                    >
                      <Image
                        src={row.right.item.thumbUrl}
                        alt={row.right.item.caption || "Rohith Varadarajan"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                        className="object-cover object-top brightness-[0.95] transition-all duration-700 ease-out group-hover:scale-[1.025] group-hover:brightness-100"
                      />
                    </button>

                    {row.right.item.caption && (
                      <figcaption className="mt-4 max-w-md text-sm text-[#8e8e8c]">
                        {row.right.item.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ================================================================
          VIEW 2: CINEMA FILMSTRIP / DARKROOM LIGHT TABLE
         ================================================================ */}
      {viewMode === "filmstrip" && activeFilm && (
        <div className="mt-12 lg:mt-16">
          {/* Large active stage */}
          <div
            className="relative mx-auto aspect-[4/5] max-h-[68vh] w-full max-w-4xl bg-[#0a0a0a] sm:aspect-[16/10]"
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleTouchEnd(e, showPrevFilm, showNextFilm)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(filmIndex)}
              aria-label="Open full screen"
              className="relative block h-full w-full cursor-zoom-in focus-visible:outline-1 focus-visible:outline-white/50"
            >
              <Image
                key={activeFilm._id}
                src={activeFilm.fullUrl}
                alt={activeFilm.caption || "Rohith Varadarajan"}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain transition-opacity duration-500"
                priority
              />
            </button>
          </div>

          {/* Caption + Prev / Next */}
          <div className="mx-auto mt-6 flex max-w-4xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-[#c6c6c4]">
              {activeFilm.caption || "Rohith Varadarajan"}
            </p>

            <div className="flex shrink-0 items-center gap-6 text-xs text-[#8e8e8c]">
              <button
                type="button"
                onClick={showPrevFilm}
                className="transition-colors hover:text-[#f3f3f1]"
              >
                Prev
              </button>
              <span className="tabular-nums text-[#666664]">
                {filmIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={showNextFilm}
                className="transition-colors hover:text-[#f3f3f1]"
              >
                Next
              </button>
            </div>
          </div>

          {/* Horizontal scrollable contact-sheet filmstrip */}
          <div
            ref={stripRef}
            className="no-scrollbar relative mx-auto mt-10 flex max-w-4xl gap-3 overflow-x-auto pb-2"
          >
            {items.map((item, idx) => {
              const isSelected = idx === filmIndex;
              return (
                <button
                  key={item._id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setFilmIndex(idx)}
                  aria-label={`Select photograph ${idx + 1}`}
                  aria-current={isSelected ? "true" : undefined}
                  className={`relative h-20 w-16 shrink-0 overflow-hidden transition-all duration-300 sm:h-24 sm:w-20 ${
                    isSelected
                      ? "opacity-100 ring-1 ring-[#f3f3f1]"
                      : "opacity-35 hover:opacity-75"
                  }`}
                >
                  <Image
                    src={item.thumbUrl}
                    alt={item.caption || `Thumbnail ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================
          FULL-SCREEN DARKROOM PORTAL LIGHTBOX (WITH SWIPE & FILMSTRIP)
         ================================================================ */}
      {activeLightbox &&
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
              onTouchEnd={(e) =>
                handleTouchEnd(e, showPrevLightbox, showNextLightbox)
              }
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
                  key={activeLightbox._id}
                  src={activeLightbox.fullUrl}
                  alt={activeLightbox.caption || "Rohith Varadarajan"}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="mt-5 flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-2xl text-sm text-[#c6c6c4]">
                  {activeLightbox.caption || "Rohith Varadarajan"}
                </p>

                {items.length > 1 && (
                  <div className="flex shrink-0 items-center gap-6 text-xs text-[#8e8e8c]">
                    <button
                      type="button"
                      onClick={showPrevLightbox}
                      aria-label="Previous photograph"
                      className="transition-colors hover:text-[#f3f3f1]"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={showNextLightbox}
                      aria-label="Next photograph"
                      className="transition-colors hover:text-[#f3f3f1]"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>

              {/* Subtle Lightbox Thumbnail Strip */}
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
