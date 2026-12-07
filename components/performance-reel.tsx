"use client";

import { useState } from "react";
import FormattedDescription from "@/components/formatted-description";
import VideoStage from "@/components/video-stage";
import { compactTitle, shortTitle } from "@/lib/youtube";

export type ReelVideo = {
  _id: string;
  title: string;
  description?: string | null;
  videoId: string | null;
  embedUrl: string | null;
};

const DWELL_MS = 9000;

function isLongNote(text?: string | null): boolean {
  if (!text) return false;
  const plain = text
    .split(/\n{2,}/)
    .filter((block) => !block.trim().startsWith("- ") && !block.includes("\n- "))
    .join(" ")
    .trim();
  return plain.length > 190;
}

/*
  Featured performances on the home page. The list moves on by itself until
  the visitor picks something or presses play; the red line under the
  current title is the timer.
*/
export default function PerformanceReel({ videos }: { videos: ReelVideo[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAuto, setIsAuto] = useState(videos.length > 1);
  const [isHeld, setIsHeld] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (videos.length === 0) return null;

  const active = videos[activeIndex];
  const isExpanded = expandedId === active._id;
  const canExpand = isLongNote(active.description);

  function select(index: number) {
    setActiveIndex(index);
    setIsPlaying(false);
    setIsAuto(false);
    setExpandedId(null);
  }

  function advance() {
    if (isAuto) {
      setActiveIndex((current) => (current + 1) % videos.length);
      setExpandedId(null);
    }
  }

  return (
    <div
      className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12"
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
    >
      <div className="min-w-0 lg:col-span-8">
        <VideoStage
          videoId={active.videoId}
          embedUrl={active.embedUrl}
          title={shortTitle(active.title)}
          playing={isPlaying}
          onPlay={() => {
            setIsPlaying(true);
            setIsAuto(false);
          }}
        />

        {/* Mobile / tablet switcher: sits directly under the video so switching
            takes one tap and the controls never jump vertically. */}
        <ol
          aria-label="Featured performances"
          className="mt-5 grid border-y border-rule lg:hidden"
          style={{
            gridTemplateColumns: `repeat(${videos.length}, minmax(0, 1fr))`,
          }}
        >
          {videos.map((video, index) => {
            const isActive = index === activeIndex;

            return (
              <li
                key={video._id}
                className={`relative min-w-0 ${
                  index > 0 ? "border-l border-rule" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-current={isActive ? "true" : undefined}
                  className={`display block w-full truncate px-2 py-3.5 text-center text-[1.25rem] tracking-[0.02em] transition-colors sm:px-3 sm:py-4 sm:text-[1.5rem] ${
                    isActive ? "text-fg" : "text-faint hover:text-fg"
                  }`}
                >
                  {compactTitle(video.title)}
                </button>

                {isActive && (
                  <span
                    key={`mobile-${video._id}-${isAuto}`}
                    aria-hidden="true"
                    className={`absolute -bottom-px left-0 h-[3px] w-full bg-felt ${
                      isAuto ? "reel-timer" : ""
                    }`}
                    style={
                      isAuto
                        ? {
                            animationDuration: `${DWELL_MS}ms`,
                            animationPlayState: isHeld ? "paused" : "running",
                          }
                        : undefined
                    }
                    onAnimationEnd={advance}
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* Uniform compact programme note: consistent height across all tracks
            so shorter notes display cleanly in full and longer notes expand on demand. */}
        <div
          className="mt-6 min-h-[11.25rem] max-w-[62ch] sm:min-h-[8.5rem] lg:mt-8"
          aria-live="polite"
        >
          <h3 className="text-[1.4rem] leading-tight font-medium sm:text-[1.6rem]">
            {shortTitle(active.title)}
          </h3>

          {active.description && (
            <div className="mt-2.5 sm:mt-3">
              <FormattedDescription
                text={active.description}
                compact
                clamped={!isExpanded}
              />

              {canExpand && (
                <button
                  type="button"
                  onClick={() => {
                    setIsAuto(false);
                    setExpandedId((current) =>
                      current === active._id ? null : active._id
                    );
                  }}
                  className="label mt-3 inline-block border-b border-rule pb-0.5 text-[0.95rem] text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {isExpanded ? "Show less" : "Read more"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Desktop right-hand programme list */}
      <ol
        aria-label="Featured performances"
        className="hidden self-start border-t border-rule lg:col-span-4 lg:block"
      >
        {videos.map((video, index) => {
          const isActive = index === activeIndex;

          return (
            <li key={video._id} className="relative border-b border-rule">
              <button
                type="button"
                onClick={() => select(index)}
                aria-current={isActive ? "true" : undefined}
                className={`display block w-full py-5 text-left text-[2.5rem] transition-colors ${
                  isActive ? "text-fg" : "text-faint hover:text-fg"
                }`}
              >
                {compactTitle(video.title)}
              </button>

              {isActive && (
                <span
                  key={`desktop-${video._id}-${isAuto}`}
                  aria-hidden="true"
                  className={`absolute -bottom-px left-0 h-[3px] w-full bg-felt ${
                    isAuto ? "reel-timer" : ""
                  }`}
                  style={
                    isAuto
                      ? {
                          animationDuration: `${DWELL_MS}ms`,
                          animationPlayState: isHeld ? "paused" : "running",
                        }
                      : undefined
                  }
                  onAnimationEnd={advance}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
