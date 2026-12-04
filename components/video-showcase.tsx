"use client";

import { useState } from "react";
import FormattedDescription from "@/components/formatted-description";

export type VideoEntry = {
  _id: string;
  title: string;
  embedUrl: string | null;
  description?: string | null;
  featuredOnHomepage?: boolean;
};

type VideoShowcaseProps = {
  videos: VideoEntry[];
};

type FilterMode = "all" | "featured" | "more";

export default function VideoShowcase({ videos }: VideoShowcaseProps) {
  const [filter, setFilter] = useState<FilterMode>("all");

  const filtered = videos.filter((v) => {
    if (filter === "featured") return Boolean(v.featuredOnHomepage);
    if (filter === "more") return !v.featuredOnHomepage;
    return true;
  });

  const tabs: { id: FilterMode; label: string; count: number }[] = [
    { id: "all", label: "All Performances", count: videos.length },
    {
      id: "featured",
      label: "Featured",
      count: videos.filter((v) => v.featuredOnHomepage).length,
    },
    {
      id: "more",
      label: "Recitals & Covers",
      count: videos.filter((v) => !v.featuredOnHomepage).length,
    },
  ];

  return (
    <div>
      {/* Clean filter tabs aligned to container edge */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`border px-5 py-2.5 text-xs font-normal uppercase tracking-[0.16em] transition-colors duration-300 ${
                active
                  ? "border-white bg-white text-black"
                  : "border-[#262626] bg-[#121212] text-[var(--muted)] hover:border-[#666] hover:text-white"
              }`}
            >
              {tab.label}{" "}
              <span
                className={`ml-1.5 tabular-nums ${
                  active ? "text-black/60" : "text-[var(--dim)]"
                }`}
              >
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Unified Cinema Split Layout matching Homepage Performances section */}
      <div className="space-y-8">
        {filtered.map((video, index) => {
          const cleanTitle = video.title.trim().replace(/\.$/, "");

          return (
            <article
              key={video._id}
              className="grid grid-cols-1 overflow-hidden border border-[#1f1f1f] bg-[#121212] lg:grid-cols-[1.35fr_1fr]"
            >
              <div className="aspect-video w-full min-w-0 bg-black lg:min-h-full">
                {video.embedUrl ? (
                  <iframe
                    src={video.embedUrl}
                    title={cleanTitle}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                      Video unavailable
                    </span>
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-col justify-between p-7 sm:p-10">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="text-base italic text-[var(--accent)]"
                      style={{ fontFamily: "var(--font-serif-accent), serif" }}
                    >
                      {video.featuredOnHomepage
                        ? "Featured Performance"
                        : "Performance"}
                    </span>
                    <span className="text-xs font-light tabular-nums tracking-[0.2em] text-[var(--dim)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-normal uppercase leading-tight tracking-[0.02em] text-white sm:text-[1.7rem]">
                    {cleanTitle}
                  </h2>

                  {video.description && (
                    <div className="mt-5">
                      <FormattedDescription text={video.description} />
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
