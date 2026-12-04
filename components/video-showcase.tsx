"use client";

import { useEffect, useRef, useState } from "react";
import FormattedDescription from "@/components/formatted-description";
import VideoStage, { YouTubeThumbnail } from "@/components/video-stage";
import { shortTitle } from "@/lib/youtube";

export type VideoEntry = {
  _id: string;
  title: string;
  videoId: string | null;
  embedUrl: string | null;
  youtubeUrl: string;
  description?: string | null;
  featuredOnHomepage?: boolean;
};

type FilterMode = "all" | "featured" | "more";

const filters: { id: FilterMode; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "more", label: "More" },
];

function applyFilter(videos: VideoEntry[], filter: FilterMode) {
  if (filter === "featured") return videos.filter((v) => v.featuredOnHomepage);
  if (filter === "more") return videos.filter((v) => !v.featuredOnHomepage);
  return videos;
}

export default function VideoShowcase({ videos }: { videos: VideoEntry[] }) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [activeId, setActiveId] = useState<string>(videos[0]?._id ?? "");
  const [isPlaying, setIsPlaying] = useState(false);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const reelItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = applyFilter(videos, filter);
  const activeIndex = Math.max(
    0,
    filtered.findIndex((video) => video._id === activeId)
  );
  const activeVideo = filtered[activeIndex] ?? filtered[0] ?? null;

  function selectVideo(video: VideoEntry) {
    setActiveId(video._id);
    setIsPlaying(false);
  }

  function changeFilter(next: FilterMode) {
    setFilter(next);
    setIsPlaying(false);
    const nextList = applyFilter(videos, next);
    if (nextList.length > 0 && !nextList.some((v) => v._id === activeId)) {
      setActiveId(nextList[0]._id);
    }
  }

  function step(direction: 1 | -1) {
    if (filtered.length <= 1) return;
    const next =
      (activeIndex + direction + filtered.length) % filtered.length;
    selectVideo(filtered[next]);
  }

  // Keep the chosen thumbnail centred in the mobile strip without moving the page.
  useEffect(() => {
    if (!activeVideo) return;
    const strip = reelRef.current;
    const item = reelItemRefs.current[activeVideo._id];
    if (!strip || !item) return;

    strip.scrollTo({
      left: Math.max(
        0,
        item.offsetLeft - strip.clientWidth / 2 + item.clientWidth / 2
      ),
      behavior: "smooth",
    });
  }, [activeVideo]);

  if (!activeVideo) {
    return (
      <p className="py-12 text-muted">Performances will be added here soon.</p>
    );
  }

  const activeTitle = shortTitle(activeVideo.title);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <div className="flex items-center gap-8">
          {filters.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => changeFilter(item.id)}
                aria-pressed={isActive}
                className={`label relative py-2 transition-colors ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[3px] bg-felt"
                  />
                )}
              </button>
            );
          })}
        </div>

        {filtered.length > 1 && (
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => step(-1)}
              className="label py-2 text-muted transition-colors hover:text-fg"
            >
              Prev
            </button>
            <span className="label tabular-nums text-faint">
              {activeIndex + 1} / {filtered.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              className="label py-2 text-muted transition-colors hover:text-fg"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-x-14 gap-y-10 lg:grid-cols-[1.62fr_1fr]">
        <div className="min-w-0">
          <VideoStage
            videoId={activeVideo.videoId}
            embedUrl={activeVideo.embedUrl}
            title={activeTitle}
            playing={isPlaying}
            onPlay={() => setIsPlaying(true)}
          />

          {/* Small screens pick from a strip under the frame */}
          {filtered.length > 1 && (
            <div
              ref={reelRef}
              className="no-scrollbar relative mt-5 flex gap-3 overflow-x-auto pb-1 lg:hidden"
            >
              {filtered.map((video) => {
                const isSelected = video._id === activeVideo._id;
                const title = shortTitle(video.title);

                return (
                  <button
                    key={video._id}
                    ref={(element) => {
                      reelItemRefs.current[video._id] = element;
                    }}
                    type="button"
                    onClick={() => selectVideo(video)}
                    aria-current={isSelected ? "true" : undefined}
                    className="w-40 shrink-0 text-left"
                  >
                    <div
                      className={`relative aspect-video w-full bg-raised transition-opacity ${
                        isSelected ? "opacity-100" : "opacity-50"
                      }`}
                    >
                      {video.videoId && (
                        <YouTubeThumbnail
                          videoId={video.videoId}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-[3px] h-[3px] bg-felt"
                        />
                      )}
                    </div>
                    <p
                      className={`mt-3 line-clamp-2 text-[0.95rem] leading-snug ${
                        isSelected ? "text-fg" : "text-muted"
                      }`}
                    >
                      {title}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-9" aria-live="polite">
            <h2 className="display text-[clamp(2.6rem,4.6vw,4.25rem)]">
              {activeTitle}
            </h2>

            {activeVideo.description && (
              <div className="mt-6 max-w-[62ch]">
                <FormattedDescription text={activeVideo.description} />
              </div>
            )}

            <a
              href={activeVideo.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link mt-8"
            >
              Open on YouTube
            </a>
          </div>
        </div>

        <aside aria-label="All performances" className="hidden lg:block">
          <ol className="border-t border-rule">
            {filtered.map((video) => {
              const isSelected = video._id === activeVideo._id;
              const title = shortTitle(video.title);

              return (
                <li key={video._id} className="relative border-b border-rule">
                  <button
                    type="button"
                    onClick={() => selectVideo(video)}
                    aria-current={isSelected ? "true" : undefined}
                    className="group flex w-full items-center gap-5 py-4 text-left"
                  >
                    <div
                      className={`relative aspect-video w-[7.5rem] shrink-0 bg-raised transition-opacity ${
                        isSelected
                          ? "opacity-100"
                          : "opacity-55 group-hover:opacity-100"
                      }`}
                    >
                      {video.videoId && (
                        <YouTubeThumbnail
                          videoId={video.videoId}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`display line-clamp-2 text-[1.6rem] leading-[0.98] transition-colors ${
                          isSelected
                            ? "text-fg"
                            : "text-muted group-hover:text-fg"
                        }`}
                      >
                        {title}
                      </p>
                      {isSelected && (
                        <p className="mt-2 text-[0.95rem] text-muted italic">
                          {isPlaying ? "Now playing" : "Selected"}
                        </p>
                      )}
                    </div>
                  </button>

                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-px left-0 h-[3px] w-full bg-felt"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </div>
  );
}
