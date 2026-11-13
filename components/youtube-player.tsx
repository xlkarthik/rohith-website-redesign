"use client";

import { useEffect, useRef } from "react";

type PlayerEvent = {
  data: number;
};

type PlayerInstance = {
  destroy: () => void;
};

type PlayerOptions = {
  videoId: string;
  width: string;
  height: string;
  playerVars: {
    controls: number;
    rel: number;
    playsinline: number;
    origin: string;
  };
  events: {
    onStateChange: (event: PlayerEvent) => void;
  };
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: PlayerOptions
      ) => PlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Load the YouTube API once and share it between player instances.
let youtubeApiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) {
    return Promise.resolve();
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        resolve();
      };

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );

      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.onerror = () => {
          youtubeApiPromise = null;
          reject(new Error("Could not load the YouTube Player API."));
        };
        document.head.appendChild(script);
      }
    });
  }

  return youtubeApiPromise;
}

type YouTubePlayerProps = {
  embedUrl: string;
  onPlaybackStart: () => void;
};

export default function YouTubePlayer({
  embedUrl,
  onPlaybackStart,
}: YouTubePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playbackCallbackRef = useRef(onPlaybackStart);

  // Keep the latest callback without rebuilding the YouTube player.
  useEffect(() => {
    playbackCallbackRef.current = onPlaybackStart;
  }, [onPlaybackStart]);

  useEffect(() => {
    let cancelled = false;
    let player: PlayerInstance | null = null;

    // Extract the video ID from the existing YouTube embed URL.
    let videoId: string;

    try {
      const url = new URL(embedUrl);
      videoId = url.pathname.split("/").filter(Boolean).pop() || "";
    } catch {
      return;
    }

    if (!videoId) return;

    loadYouTubeApi()
      .then(() => {
        if (cancelled || !containerRef.current || !window.YT?.Player) {
          return;
        }

        player = new window.YT.Player(containerRef.current, {
          videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            controls: 1,
            rel: 0,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onStateChange: (event) => {
              // YouTube state 1 means the video is actually playing.
              if (event.data === 1) {
                playbackCallbackRef.current();
              }
            },
          },
        });
      })
      .catch((error: Error) => {
        console.error(error.message);
      });

    return () => {
      cancelled = true;
      player?.destroy();
    };
  }, [embedUrl]);

  return <div ref={containerRef} className="h-full w-full" />;
}
