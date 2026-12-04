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

  if (videos.length === 0) return null;

  const active = videos[activeIndex];

  function select(index: number) {
    setActiveIndex(index);
    setIsPlaying(false);
    setIsAuto(false);
  }

  return (
    <div
      className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12"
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

        {/* Every note shares one grid cell, so the block is always as tall as
            the longest and nothing below jumps when the list moves on. */}
        <div className="mt-8 grid max-w-[62ch]" aria-live="polite">
          {videos.map((video, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={video._id}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                  isActive ? "opacity-100" : "invisible opacity-0"
                }`}
              >
                <h3 className="text-[1.6rem] leading-tight font-medium">
                  {shortTitle(video.title)}
                </h3>
                <div className="mt-3">
                  <FormattedDescription text={video.description} compact />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ol className="self-start border-t border-rule lg:col-span-4">
        {videos.map((video, index) => {
          const isActive = index === activeIndex;

          return (
            <li key={video._id} className="relative border-b border-rule">
              <button
                type="button"
                onClick={() => select(index)}
                aria-current={isActive ? "true" : undefined}
                className={`display block w-full py-5 text-left text-[2.1rem] transition-colors lg:text-[2.5rem] ${
                  isActive ? "text-fg" : "text-faint hover:text-fg"
                }`}
              >
                {compactTitle(video.title)}
              </button>

              {isActive && (
                <span
                  key={`${video._id}-${isAuto}`}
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
                  onAnimationEnd={() => {
                    if (isAuto) {
                      setActiveIndex((index + 1) % videos.length);
                    }
                  }}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
