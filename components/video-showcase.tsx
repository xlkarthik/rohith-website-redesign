"use client";

import { useEffect, useRef, useState } from "react";
import FormattedDescription from "@/components/formatted-description";

export type VideoEntry = {
  _id: string;
  title: string;
  videoId: string | null;
  embedUrl: string | null;
  youtubeUrl: string;
  description?: string | null;
  featuredOnHomepage?: boolean;
};

type VideoShowcaseProps = {
  videos: VideoEntry[];
};

type FilterMode = "all" | "featured" | "more";

function YouTubeThumbnail({
  videoId,
  alt,
  className = "",
}: {
  videoId: string;
  alt: string;
  className?: string;
}) {
  const [fallbackForId, setFallbackForId] = useState<string | null>(null);
  const useFallback = fallbackForId === videoId;
  const src = useFallback
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        if (!useFallback) setFallbackForId(videoId);
      }}
      onLoad={(e) => {
        // YouTube returns a 120x90 grey placeholder when maxresdefault is unavailable
        if (e.currentTarget.naturalWidth <= 120 && !useFallback) {
          setFallbackForId(videoId);
        }
      }}
    />
  );
}

function getShortTitle(rawTitle: string): string {
  const cleaned = rawTitle.trim().replace(/\.$/, "");
  const withoutAuthor = cleaned
    .replace(/\s+by\s+Rohith\s+Varadarajan$/i, "")
    .trim();
  return withoutAuthor || cleaned;
}

export default function VideoShowcase({ videos }: VideoShowcaseProps) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [activeId, setActiveId] = useState<string>(videos[0]?._id ?? "");
  const [isPlaying, setIsPlaying] = useState(false);
  const mobileReelRef = useRef<HTMLDivElement | null>(null);
  const mobileItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = videos.filter((v) => {
    if (filter === "featured") return Boolean(v.featuredOnHomepage);
    if (filter === "more") return !v.featuredOnHomepage;
    return true;
  });

  const activeIndex = Math.max(
    0,
    filtered.findIndex((v) => v._id === activeId)
  );
  const activeVideo = filtered[activeIndex] ?? filtered[0] ?? null;

  function selectVideo(video: VideoEntry, autoplay = false) {
    setActiveId(video._id);
    setIsPlaying(autoplay);
  }

  function handleFilterChange(nextFilter: FilterMode) {
    setFilter(nextFilter);
    setIsPlaying(false);
    const nextList = videos.filter((v) => {
      if (nextFilter === "featured") return Boolean(v.featuredOnHomepage);
      if (nextFilter === "more") return !v.featuredOnHomepage;
      return true;
    });
    if (nextList.length > 0 && !nextList.some((v) => v._id === activeId)) {
      setActiveId(nextList[0]._id);
    }
  }

  function showPrev() {
    if (filtered.length <= 1) return;
    const prevIdx = (activeIndex - 1 + filtered.length) % filtered.length;
    selectVideo(filtered[prevIdx], false);
  }

  function showNext() {
    if (filtered.length <= 1) return;
    const nextIdx = (activeIndex + 1) % filtered.length;
    selectVideo(filtered[nextIdx], false);
  }

  // Keep active mobile thumbnail centered inside the horizontal reel only (never scrolls page vertically)
  useEffect(() => {
    if (!activeVideo) return;
    const container = mobileReelRef.current;
    const target = mobileItemRefs.current[activeVideo._id];
    if (!container || !target) return;

    const targetLeft =
      target.offsetLeft - container.clientWidth / 2 + target.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeVideo]);

  if (!activeVideo) {
    return (
      <p className="py-12 text-sm text-[#8e8e8c]">
        Performances will be added here soon.
      </p>
    );
  }

  const tabs: { id: FilterMode; label: string }[] = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    { id: "more", label: "More" },
  ];

  const cleanActiveTitle = activeVideo.title.trim().replace(/\.$/, "");

  return (
    <div>
      {/* Quiet filter switcher + Prev / Next */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-7">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`pb-1.5 text-[13px] transition-colors ${
                  active
                    ? "border-b border-[#c69536] text-[#f3f3f1]"
                    : "border-b border-transparent text-[#7a7a78] hover:text-[#f3f3f1]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filtered.length > 1 && (
          <div className="flex items-center gap-5 text-xs text-[#8e8e8c]">
            <button
              type="button"
              onClick={showPrev}
              className="transition-colors hover:text-[#f3f3f1]"
            >
              Prev
            </button>
            <span className="tabular-nums text-[#666664]">
              {activeIndex + 1} / {filtered.length}
            </span>
            <button
              type="button"
              onClick={showNext}
              className="transition-colors hover:text-[#f3f3f1]"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Concert Screening Room: Cinema Stage (left) + Programme Queue (right on desktop) */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.55fr_0.95fr] lg:gap-12">
        {/* Left: Active Stage + Programme Notes */}
        <div className="min-w-0">
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            {isPlaying && activeVideo.embedUrl ? (
              <iframe
                key={activeVideo._id}
                src={`${activeVideo.embedUrl}?autoplay=1&rel=0`}
                title={cleanActiveTitle}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : activeVideo.videoId ? (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play ${cleanActiveTitle}`}
                className="group relative block h-full w-full text-left focus-visible:outline-1 focus-visible:outline-white/70"
              >
                <YouTubeThumbnail
                  videoId={activeVideo.videoId}
                  alt={cleanActiveTitle}
                  className="h-full w-full object-cover brightness-[0.86] transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-95"
                />

                {/* Subtle bottom dark gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />

                {/* Minimalist monochrome play button */}
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/55 bg-black/45 text-[#f3f3f1] backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-white group-hover:bg-[#f3f3f1] group-hover:text-[#0a0a0a] sm:h-20 sm:w-20">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="ml-1 h-6 w-6 sm:h-7 sm:w-7"
                    fill="currentColor"
                  >
                    <path d="M8 5.5v13l11-6.5L8 5.5Z" />
                  </svg>
                </span>
              </button>
            ) : (
              <div className="flex h-full items-center justify-center bg-[#111] text-sm text-[#8e8e8c]">
                Video unavailable
              </div>
            )}
          </div>

          {/* Mobile-only horizontal thumbnail reel right below the stage */}
          {filtered.length > 1 && (
            <div
              ref={mobileReelRef}
              className="no-scrollbar relative mt-4 flex gap-3 overflow-x-auto pb-1 lg:hidden"
            >
              {filtered.map((video) => {
                const isSelected = video._id === activeVideo._id;
                const shortTitle = getShortTitle(video.title);

                return (
                  <button
                    key={video._id}
                    ref={(el) => {
                      mobileItemRefs.current[video._id] = el;
                    }}
                    type="button"
                    onClick={() => selectVideo(video, false)}
                    aria-current={isSelected ? "true" : undefined}
                    className={`w-40 shrink-0 text-left transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-45"
                    }`}
                  >
                    <div
                      className={`relative aspect-video w-full overflow-hidden bg-[#111] ${
                        isSelected ? "ring-1 ring-[#f3f3f1]" : ""
                      }`}
                    >
                      {video.videoId && (
                        <YouTubeThumbnail
                          videoId={video.videoId}
                          alt={shortTitle}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <p
                      className={`mt-2 line-clamp-2 text-xs leading-snug ${
                        isSelected ? "text-[#f3f3f1]" : "text-[#8e8e8c]"
                      }`}
                    >
                      {shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Video Programme Notes */}
          <div className="mt-7" aria-live="polite">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-serif text-3xl font-light leading-tight text-[#f3f3f1] sm:text-4xl">
                {cleanActiveTitle}
              </h2>

              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs text-[#8e8e8c] transition-colors hover:text-[#f3f3f1]"
              >
                Open on YouTube
              </a>
            </div>

            {activeVideo.description && (
              <div className="mt-5 max-w-[64ch]">
                <FormattedDescription text={activeVideo.description} />
              </div>
            )}
          </div>
        </div>

        {/* Right (Desktop): Recital Programme Queue */}
        <aside
          aria-label="Performance programme"
          className="hidden min-w-0 lg:block"
        >
          <p className="mb-4 text-xs text-[#7a7a78]">Programme</p>

          <ul className="space-y-3">
            {filtered.map((video) => {
              const isSelected = video._id === activeVideo._id;
              const shortTitle = getShortTitle(video.title);

              return (
                <li key={video._id}>
                  <button
                    type="button"
                    onClick={() => selectVideo(video, false)}
                    aria-current={isSelected ? "true" : undefined}
                    className={`group flex w-full items-center gap-4 border-l-2 p-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[#c69536] bg-[#121213]/90"
                        : "border-transparent opacity-65 hover:bg-white/[0.03] hover:opacity-100"
                    }`}
                  >
                    <div className="relative aspect-video w-28 shrink-0 overflow-hidden bg-[#111]">
                      {video.videoId && (
                        <YouTubeThumbnail
                          videoId={video.videoId}
                          alt={shortTitle}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {isSelected && (
                        <span className="absolute bottom-1.5 left-1.5 bg-black/75 px-1.5 py-0.5 text-[10px] tracking-[0.06em] text-[#f3f3f1]">
                          {isPlaying ? "Playing" : "Selected"}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`line-clamp-2 font-serif text-lg leading-snug transition-colors ${
                          isSelected
                            ? "text-[#f3f3f1]"
                            : "text-[#c4c4c2] group-hover:text-[#f3f3f1]"
                        }`}
                      >
                        {shortTitle}
                      </p>
                      {video.featuredOnHomepage && (
                        <p className="mt-1 text-[11px] text-[#7a7a78]">
                          Featured
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
