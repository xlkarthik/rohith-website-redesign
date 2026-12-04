"use client";

import { useState } from "react";
import Depth from "@/components/depth";

export function YouTubeThumbnail({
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
      loading="lazy"
      className={className}
      onError={() => {
        if (!useFallback) setFallbackForId(videoId);
      }}
      onLoad={(event) => {
        // YouTube answers with a 120x90 grey tile when there is no max-res frame.
        if (event.currentTarget.naturalWidth <= 120 && !useFallback) {
          setFallbackForId(videoId);
        }
      }}
    />
  );
}

type VideoStageProps = {
  videoId: string | null;
  embedUrl: string | null;
  title: string;
  playing: boolean;
  onPlay: () => void;
};

/*
  The frame a video plays in. Until it starts it is a still that leans
  toward the pointer; once playing it lies flat so the player is easy to use.
*/
export default function VideoStage({
  videoId,
  embedUrl,
  title,
  playing,
  onPlay,
}: VideoStageProps) {
  const isLive = playing && Boolean(embedUrl);

  return (
    <Depth className="tilt">
      <div
        className="tilt-body tilt-shadow tone-ebony relative aspect-video w-full"
        style={isLive ? { transform: "none" } : undefined}
      >
        {isLive ? (
          <iframe
            key={videoId}
            src={`${embedUrl}?autoplay=1&rel=0`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : videoId ? (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play ${title}`}
            className="press-target absolute inset-0 block text-left [transform-style:preserve-3d]"
          >
            <YouTubeThumbnail
              videoId={videoId}
              alt=""
              className="h-full w-full object-cover"
            />
            <span className="key-btn tilt-pop absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 12 14"
                className="h-[0.72em] w-auto"
                fill="currentColor"
              >
                <path d="M0 0v14l12-7z" />
              </svg>
              Play
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted">
            Video unavailable
          </div>
        )}
      </div>
    </Depth>
  );
}
