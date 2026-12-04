"use client";

import { useEffect, useState } from "react";

export type HighlightSlide = {
  id: string;
  excerpt: string;
  source: string;
  detail: string;
  href?: string | null;
  linkLabel?: string;
};

type HighlightsSliderProps = {
  items: HighlightSlide[];
};

export default function HighlightsSlider({ items }: HighlightsSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [items.length, isPaused]);

  if (items.length === 0) return null;

  const current = items[activeIndex];

  function handlePrev() {
    setActiveIndex((c) => (c - 1 + items.length) % items.length);
  }

  function handleNext() {
    setActiveIndex((c) => (c + 1) % items.length);
  }

  return (
    <div
      className="border border-[#1f1f1f] bg-[#121212] p-8 sm:p-12 lg:p-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        key={current.id}
        aria-live="polite"
        className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12"
      >
        {/* Quote body */}
        <div className="min-w-0 lg:col-span-8">
          <span
            aria-hidden="true"
            className="block font-serif text-5xl italic leading-none text-[var(--accent)] sm:text-6xl"
          >
            &ldquo;
          </span>
          <blockquote className="mt-2 font-serif text-2xl italic leading-[1.4] text-[#d8d8d8] sm:text-[1.75rem] lg:text-[1.95rem]">
            {current.excerpt}
          </blockquote>
        </div>

        {/* Attribution */}
        <div className="flex min-w-0 flex-col items-start gap-1.5 border-t border-[#222] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <p className="font-sans text-xl font-normal uppercase tracking-[0.03em] text-white">
            {current.source}
          </p>
          <p className="font-sans text-sm font-light uppercase tracking-[0.16em] text-[var(--muted)]">
            {current.detail}
          </p>

          {current.href && (
            <a
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link mt-3 text-xs uppercase tracking-[0.18em]"
            >
              {current.linkLabel || "Read Feature"}
            </a>
          )}
        </div>
      </div>

      {/* Clean internal bottom controls bar — zero overhanging overlap */}
      {items.length > 1 && (
        <div className="mt-10 flex items-center justify-between border-t border-[#222] pt-6">
          <div className="flex items-center gap-4">
            <span className="text-xs font-light tabular-nums tracking-[0.2em] text-[var(--muted)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show highlight ${idx + 1}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className={`h-[2px] transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-8 bg-[var(--accent)]"
                      : "w-3 bg-[#333] hover:bg-[#666]"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous highlight"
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
              onClick={handleNext}
              aria-label="Next highlight"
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
        </div>
      )}
    </div>
  );
}
