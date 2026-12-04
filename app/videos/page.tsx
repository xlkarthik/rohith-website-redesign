import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import PageWatermark from "@/components/page-watermark";
import VideoShowcase, { type VideoEntry } from "@/components/video-showcase";

export const metadata: Metadata = {
  title: "Videos",
  description: "Piano performances and recordings by Rohith Varadarajan.",
};

const allVideosQuery = `*[_type == "video"]
  | order(featuredOnHomepage desc, displayOrder asc) {
    _id,
    title,
    youtubeUrl,
    description,
    featuredOnHomepage
  }`;

function getYouTubeVideoId(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    return (
      parsedUrl.searchParams.get("v") ||
      (parsedUrl.hostname === "youtu.be"
        ? parsedUrl.pathname.slice(1).split("/")[0]
        : parsedUrl.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]) ||
      null
    );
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

  const videos: VideoEntry[] = rawVideos.map((video) => {
    const videoId = getYouTubeVideoId(video.youtubeUrl);
    return {
      _id: video._id,
      title: video.title,
      videoId,
      embedUrl: videoId ? `https://www.youtube.com/embed/${videoId}` : null,
      youtubeUrl: video.youtubeUrl,
      description: video.description,
      featuredOnHomepage: video.featuredOnHomepage,
    };
  });

  return (
    <main className="flex-1 bg-[#0a0a0a]">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-14 pb-24 lg:pt-20 lg:pb-32">
        <PageWatermark
          title="Videos"
          as="h1"
          action={
            <a
              href="https://www.youtube.com/@RohithVaradarajanOfficial"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm"
            >
              YouTube channel
            </a>
          }
        />

        <div className="mt-10">
          <VideoShowcase videos={videos} />

          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 pt-4 text-sm">
            <a
              href="https://www.youtube.com/@RohithVaradarajanOfficial"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              More on YouTube
            </a>

            <Link
              href="/biography"
              className="text-[#8e8e8c] transition-colors hover:text-[#f3f3f1]"
            >
              Biography
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
