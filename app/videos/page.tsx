import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import PageWatermark from "@/components/page-watermark";
import VideoShowcase, { type VideoEntry } from "@/components/video-showcase";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Watch piano performances, recitals, original compositions and arrangements by Rohith Varadarajan.",
};

const allVideosQuery = `*[_type == "video"]
  | order(featuredOnHomepage desc, displayOrder asc) {
    _id,
    title,
    youtubeUrl,
    description,
    featuredOnHomepage
  }`;

function getYouTubeEmbedUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    const videoId =
      parsedUrl.searchParams.get("v") ||
      (parsedUrl.hostname === "youtu.be"
        ? parsedUrl.pathname.slice(1).split("/")[0]
        : parsedUrl.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]);

    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}

type SanityVideo = {
  _id: string;
  title: string;
  youtubeUrl: string;
  description?: string | null;
  featuredOnHomepage?: boolean;
};

export default async function Videos() {
  const rawVideos = await client.fetch<SanityVideo[]>(allVideosQuery);

  const videos: VideoEntry[] = rawVideos.map((video) => ({
    _id: video._id,
    title: video.title,
    embedUrl: getYouTubeEmbedUrl(video.youtubeUrl),
    description: video.description,
    featuredOnHomepage: video.featuredOnHomepage,
  }));

  return (
    <main className="flex-1 bg-black">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-12 pb-24 lg:pt-16 lg:pb-32">
        <PageWatermark
          eyebrow="Watch & Listen"
          title="Videos"
          as="h1"
          action={
            <a
              href="https://www.youtube.com/@RohithVaradarajanOfficial"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm font-light uppercase tracking-[0.18em]"
            >
              YouTube Channel
            </a>
          }
        />

        <div className="mt-10">
          <VideoShowcase videos={videos} />

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#1f1f1f] pt-10 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-baseline gap-2 text-lg font-light text-[#a3a3a3] sm:text-xl">
              <span>More performances on</span>
              <a
                href="https://www.youtube.com/@RohithVaradarajanOfficial"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-normal text-white"
              >
                YouTube channel
              </a>
            </div>

            <Link
              href="/biography"
              className="ghost-btn h-11 px-6 text-xs tracking-[0.16em]"
            >
              Read Biography
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
