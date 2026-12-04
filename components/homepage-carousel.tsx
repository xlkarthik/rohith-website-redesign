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

function getCompactLabel(rawTitle: string): string {
  const cleaned = rawTitle.trim().replace(/\.$/, "");
  const primary = cleaned.split(/\s+[-–|]\s+/)[0].trim();
  const withoutAuthor = primary
    .replace(/\s+by\s+Rohith\s+Varadarajan$/i, "")
    .trim();
  const withoutCover = withoutAuthor.replace(/\s+Piano\s+Cover$/i, "").trim();
  return withoutCover || cleaned;
}

export default function HomepageCarousel({ slides }: HomepageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 8500);
    return () => window.clearInterval(intervalId);
  }, [slides.length, isPaused]);

  // Center the active tab ONLY within the horizontal tablist container (never scrolls the page vertically)
  useEffect(() => {
    const container = tablistRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!container || !activeTab) return;

    const targetLeft =
      activeTab.offsetLeft -
      container.clientWidth / 2 +
      activeTab.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  if (slides.length === 0) return null;

  const currentSlide = slides[activeIndex];
  const cleanTitle = currentSlide.title.trim().replace(/\.$/, "");

  function showPrevious() {
    setIsPaused(true);
    setActiveIndex((c) => (c - 1 + slides.length) % slides.length);
  }

  function showNext() {
    setIsPaused(true);
    setActiveIndex((c) => (c + 1) % slides.length);
  }

  function selectSlide(index: number) {
    setActiveIndex(index);
    setIsPaused(true);
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Clean single-row tab strip directly above the player (easy 1-tap on mobile & desktop, zero numbering) */}
      {slides.length > 1 && (
        <div className="mb-8 flex items-center justify-between gap-6 border-b border-[var(--hairline-soft)]">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Select performance or featured publication"
            className="no-scrollbar relative flex min-w-0 flex-1 snap-x snap-mandatory gap-6 overflow-x-auto sm:gap-8"
          >
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              const label = getCompactLabel(slide.title);

              return (
                <button
                  key={slide._id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectSlide(index)}
                  className={`relative -mb-px shrink-0 snap-start border-b pb-3.5 text-[13px] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "border-[#f3f3f1] text-[#f3f3f1]"
                      : "border-transparent text-[#7a7a78] hover:text-[#f3f3f1]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-4 pb-3 text-xs text-[#8e8e8c] sm:flex">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous item"
              className="transition-colors hover:text-[#f3f3f1]"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next item"
              className="transition-colors hover:text-[#f3f3f1]"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Unboxed media + quiet programme note */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.45fr_0.95fr] lg:gap-12">
        <div className="min-w-0 bg-black">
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
              className="photo-blend-soft group relative block aspect-video w-full"
              aria-label={`Read ${cleanTitle}`}
            >
              <Image
                src={currentSlide.imageUrl}
                alt={currentSlide.imageAlt || cleanTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-contain p-4 transition-opacity duration-500 group-hover:opacity-90"
              />
            </a>
          ) : (
            <div className="flex aspect-video items-center justify-center bg-[#111]">
              <p className="text-sm text-[#8e8e8c]">Content coming soon</p>
            </div>
          )}

          {/* Mobile compact Prev / Next bar directly beneath video */}
          {slides.length > 1 && (
            <div className="mt-4 flex items-center justify-between border-b border-[var(--hairline-soft)] pb-3 text-xs text-[#8e8e8c] sm:hidden">
              <span>
                {currentSlide.type === "video" ? "Performance" : "Publication"}
              </span>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous item"
                  className="hover:text-[#f3f3f1]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next item"
                  className="hover:text-[#f3f3f1]"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 lg:pt-1" aria-live="polite">
          <h3 className="font-serif text-3xl font-light leading-[1.16] text-[#f3f3f1] sm:text-[2rem]">
            {cleanTitle}
          </h3>

          <div className="mt-4">
            <FormattedDescription text={currentSlide.description} compact />
          </div>

          {currentSlide.type === "publication" && currentSlide.href && (
            <div className="mt-6">
              <a
                href={currentSlide.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
              >
                Read issue
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
