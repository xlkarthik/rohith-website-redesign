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

  const tabs: { id: FilterMode; label: string }[] = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    { id: "more", label: "More" },
  ];

  return (
    <div>
      {/* Plain underline filter tabs */}
      <div className="mb-12 flex flex-wrap items-center gap-7 border-b border-[var(--hairline-soft)]">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`-mb-px border-b pb-3 text-[13px] transition-colors ${
                active
                  ? "border-[#f3f3f1] text-[#f3f3f1]"
                  : "border-transparent text-[#7a7a78] hover:text-[#f3f3f1]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Simple 2-column video grid */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {filtered.map((video) => {
          const cleanTitle = video.title.trim().replace(/\.$/, "");

          return (
            <article key={video._id} className="min-w-0">
              <div className="aspect-video w-full bg-black">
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
                  <div className="flex h-full items-center justify-center bg-[#111] text-sm text-[#8e8e8c]">
                    Video unavailable
                  </div>
                )}
              </div>

              <div className="mt-5">
                <h2 className="font-serif text-2xl font-light leading-snug text-[#f3f3f1] sm:text-[1.7rem]">
                  {cleanTitle}
                </h2>

                {video.description && (
                  <div className="mt-3">
                    <FormattedDescription text={video.description} />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
