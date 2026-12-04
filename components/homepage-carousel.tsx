"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import YouTubePlayer from "@/components/youtube-player";
import FormattedDescription from "@/components/formatted-description";

export type CarouselSlide = {
  _id: string;
  displayOrder?: number;
  type: "video" | "publication";
  title: string;
  description?: string | null;
  embedUrl?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  href?: string | null;
};

type HomepageCarouselProps = {
  slides: CarouselSlide[];
};

function getCompactPillTitle(rawTitle: string): string {
  const cleaned = rawTitle.trim().replace(/\.$/, "");
  // Shorten verbose suffixes like "- Fazil Say by Rohith Varadarajan" for crisp mobile pills
  const primary = cleaned.split(/\s+[-–|]\s+/)[0].trim();
  const withoutAuthor = primary.replace(/\s+by\s+Rohith\s+Varadarajan$/i, "").trim();
  const withoutCover = withoutAuthor.replace(/\s+Piano\s+Cover$/i, "").trim();
  return withoutCover || cleaned;
}

export default function HomepageCarousel({ slides }: HomepageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 8000);

    return () => window.clearInterval(intervalId);
  }, [slides.length, isPaused]);

  // Keep active mobile pill centered in the horizontal selector bar
  useEffect(() => {
    const activePill = pillRefs.current[activeIndex];
    if (activePill && typeof activePill.scrollIntoView === "function") {
      activePill.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  if (slides.length === 0) {
    return null;
  }

  const currentSlide = slides[activeIndex];
  const cleanTitle = currentSlide.title.trim().replace(/\.$/, "");

  function showPreviousSlide() {
    setIsPaused(true);
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNextSlide() {
    setIsPaused(true);
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  function selectSlide(index: number) {
    setActiveIndex(index);
    setIsPaused(true);
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Mobile-only compact horizontal pill selector right ABOVE the video player */}
      {slides.length > 1 && (
        <div
          role="tablist"
          aria-label="Select featured performance or press item"
          className="no-scrollbar mb-3 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 lg:hidden"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const compactTitle = getCompactPillTitle(slide.title);

            return (
              <button
                key={slide._id}
                ref={(el) => {
                  pillRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectSlide(index)}
                className={`flex shrink-0 snap-start items-center gap-2 border px-3.5 py-2.5 text-xs uppercase tracking-[0.12em] transition-colors duration-200 ${
                  isActive
                    ? "border-white bg-white font-medium text-black"
                    : "border-[#262626] bg-[#121212] font-light text-[#a8a8a8] active:border-[var(--accent)]"
                }`}
              >
                <span
                  className={`tabular-nums ${
                    isActive ? "text-black/70" : "text-[var(--accent)]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap">{compactTitle}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main architectural stage block */}
      <div className="relative overflow-hidden border border-[#1f1f1f] bg-[#121212]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.95fr]">
          {/* Media Stage */}
          <div className="relative min-w-0 bg-black">
            {currentSlide.type === "video" && currentSlide.embedUrl ? (
              <div className="aspect-video w-full">
                <YouTubePlayer
                  embedUrl={currentSlide.embedUrl}
                  onPlaybackStart={() => setIsPaused(true)}
                />
              </div>
            ) : currentSlide.type === "publication" && currentSlide.imageUrl ? (
              <a
                href={currentSlide.href || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video w-full overflow-hidden bg-[#0a0a0a]"
                aria-label={`Read ${cleanTitle}`}
              >
                <Image
                  src={currentSlide.imageUrl}
                  alt={currentSlide.imageAlt || cleanTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-contain p-4 transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />
              </a>
            ) : (
              <div className="flex aspect-video items-center justify-center">
                <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
                  Content coming soon
                </p>
              </div>
            )}
          </div>

          {/* Mobile-only Prev/Next + counter bar directly below video (above description) */}
          {slides.length > 1 && (
            <div className="flex items-center justify-between border-y border-[#1f1f1f] bg-[#0d0d0d] px-5 py-3 lg:hidden">
              <div className="flex items-center gap-3">
                <p
                  className="text-base italic text-[var(--accent)]"
                  style={{ fontFamily: "var(--font-serif-accent), serif" }}
                >
                  {currentSlide.type === "video"
                    ? "Selected Performance"
                    : "Featured Press"}
                </p>
                <span className="text-xs font-light tabular-nums tracking-[0.18em] text-[var(--dim)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={showPreviousSlide}
                  aria-label="Previous featured item"
                  className="flex h-9 w-9 items-center justify-center border border-[#2a2a2a] bg-black text-[var(--muted)] transition-colors active:border-white active:text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M10.5 3.5 6 8l4.5 4.5" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={showNextSlide}
                  aria-label="Next featured item"
                  className="flex h-9 w-9 items-center justify-center border border-[#2a2a2a] bg-black text-[var(--muted)] transition-colors active:border-white active:text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M5.5 3.5 10 8l-4.5 4.5" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Editorial Programme Notes */}
          <div
            className="flex min-w-0 flex-col justify-between p-6 sm:p-10 lg:p-12"
            aria-live="polite"
          >
            <div>
              {/* Desktop category & counter header */}
              <div className="hidden items-center justify-between gap-4 lg:flex">
                <p
                  className="text-lg italic text-[var(--accent)]"
                  style={{ fontFamily: "var(--font-serif-accent), serif" }}
                >
                  {currentSlide.type === "video"
                    ? "Selected Performance"
                    : "Featured Press"}
                </p>

                <span className="text-xs font-light tabular-nums tracking-[0.2em] text-[var(--dim)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-normal uppercase leading-[1.18] tracking-[0.02em] text-white sm:text-2xl lg:mt-4 lg:text-3xl">
                {cleanTitle}
              </h3>

              <div className="mt-4 lg:mt-5">
                <FormattedDescription
                  text={currentSlide.description}
                  compact
                />
              </div>

              {/* Mobile-only publication CTA */}
              {currentSlide.type === "publication" && currentSlide.href && (
                <div className="mt-6 lg:hidden">
                  <a
                    href={currentSlide.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage-cta text-sm"
                  >
                    Read Publication
                  </a>
                </div>
              )}
            </div>

            {/* Desktop footer controls */}
            <div className="mt-8 hidden flex-wrap items-center justify-between gap-4 border-t border-[#242424] pt-6 lg:flex">
              {currentSlide.type === "publication" && currentSlide.href ? (
                <a
                  href={currentSlide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stage-cta text-sm"
                >
                  Read Publication
                </a>
              ) : (
                <span className="text-xs font-light uppercase tracking-[0.2em] text-[var(--dim)]">
                  Press play to listen
                </span>
              )}

              {slides.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPreviousSlide}
                    aria-label="Previous featured item"
                    className="flex h-11 w-11 items-center justify-center border border-[#262626] bg-black text-[var(--muted)] transition-colors duration-300 hover:border-white hover:bg-[#1a1a1a] hover:text-white"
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
                    onClick={showNextSlide}
                    aria-label="Next featured item"
                    className="flex h-11 w-11 items-center justify-center border border-[#262626] bg-black text-[var(--muted)] transition-colors duration-300 hover:border-white hover:bg-[#1a1a1a] hover:text-white"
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
        </div>
      </div>

      {/* Desktop-only Programme Index Strip below player */}
      {slides.length > 1 && (
        <div className="mt-4 hidden gap-2 lg:grid lg:grid-cols-4">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const titleShort = slide.title.trim().replace(/\.$/, "");

            return (
              <button
                key={slide._id}
                type="button"
                onClick={() => selectSlide(index)}
                aria-current={isActive ? "true" : undefined}
                className={`group flex w-full min-w-0 flex-col items-start overflow-hidden border px-5 py-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[var(--accent)] bg-[#141414]"
                    : "border-[#1c1c1c] bg-[#0a0a0a] hover:border-[#333] hover:bg-[#121212]"
                }`}
              >
                <div className="flex w-full items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                  <span
                    className={
                      isActive ? "text-[var(--accent)]" : "text-[var(--dim)]"
                    }
                  >
                    {String(index + 1).padStart(2, "0")} ·{" "}
                    {slide.type === "video" ? "Video" : "Press"}
                  </span>
                </div>
                <span
                  className={`mt-2 line-clamp-1 text-sm font-normal tracking-[0.02em] transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[var(--muted)] group-hover:text-white"
                  }`}
                >
                  {titleShort}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
