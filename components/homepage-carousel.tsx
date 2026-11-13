"use client";

import ArrowIcon from "@/components/arrow-icon";
import YouTubePlayer from "@/components/youtube-player";


import Image from "next/image";
import { useEffect, useState } from "react";

// Defines the content required to display each carousel slide.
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

export default function HomepageCarousel({
  slides,
}: HomepageCarouselProps) {
  // Tracks which slide is currently visible.
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatically advances the carousel every three seconds.
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [slides.length, isPaused]);

  // Stop rendering the carousel if Sanity has no selected content.
  if (slides.length === 0) {
    return null;
  }

  const currentSlide = slides[activeIndex];

  // Move to the previous slide, wrapping around at the beginning.
  function showPreviousSlide() {
    setActiveIndex((current) =>
      (current - 1 + slides.length) % slides.length
    );
  }

  // Move to the next slide, wrapping around at the end.
  function showNextSlide() {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  return (
    <div className="mt-10">
      {/* Displays the currently selected video or publication. */}
      <div className="overflow-hidden bg-[var(--surface)]">
        {currentSlide.type === "video" && currentSlide.embedUrl ? (
          <div className="aspect-video">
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
            className="group block"
            aria-label={`Read ${currentSlide.title.replace(/\.$/, "")}`}
          >
            {/* The publication image links directly to its external page. */}
            <div className="relative aspect-video">
              <Image
                src={currentSlide.imageUrl}
                alt={currentSlide.imageAlt || currentSlide.title}
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-contain transition-opacity group-hover:opacity-90"
              />
            </div>
          </a>
        ) : (
          <div className="flex aspect-video items-center justify-center">
            <p className="text-sm text-[var(--muted)]">
              Content will be available soon.
            </p>
          </div>
        )}
      </div>

      {/* Displays the title and description of the active slide. */}
      <div className="mt-6" aria-live="polite">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          {currentSlide.type === "video" ? "Performance" : "Featured publication"}
        </p>

        <h3 className="mt-3 text-2xl md:text-3xl">
          {currentSlide.title.replace(/\.$/, "")}
        </h3>

        {currentSlide.description && (
          <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
            {currentSlide.description}
          </p>
        )}

        {/* Provides a visible link to the publication outside its image. */}
        {currentSlide.type === "publication" && currentSlide.href && (
          <a
            href={currentSlide.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block border-b border-[var(--foreground)] pb-2 text-sm hover:text-[var(--accent)]"
          >
            Read publication <ArrowIcon />
          </a>
        )}
      </div>

      {/* Carousel navigation controls and slide indicators. */}
      {slides.length > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous slide"
              className="border border-[var(--border)] px-4 py-2 text-lg transition-colors hover:border-[var(--accent)]"
            >
              <ArrowIcon direction="left" />
            </button>

            <button
              type="button"
              onClick={showNextSlide}
              aria-label="Next slide"
              className="border border-[var(--border)] px-4 py-2 text-lg transition-colors hover:border-[var(--accent)]"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide._id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-2 w-2 rounded-full transition-colors ${
                  activeIndex === index
                    ? "bg-[var(--accent)]"
                    : "bg-[var(--muted)] opacity-40"
                }`}
              />
            ))}
          </div>

          <p className="text-xs tabular-nums text-[var(--muted)]">
            {activeIndex + 1} / {slides.length}
          </p>
        </div>
      )}
    </div>
  );
}