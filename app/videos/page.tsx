import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import PageTitle from "@/components/page-title";
import VideoShowcase, { type VideoEntry } from "@/components/video-showcase";
import { getEmbedUrl, getYouTubeVideoId } from "@/lib/youtube";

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

type SanityVideo = {
  _id: string;
  title: string;
  youtubeUrl: string;
  description?: string | null;
  featuredOnHomepage?: boolean;
};

const CHANNEL_URL = "https://www.youtube.com/@RohithVaradarajanOfficial";

export default async function Videos() {
  const rawVideos = await client.fetch<SanityVideo[]>(allVideosQuery);

  const videos: VideoEntry[] = rawVideos.map((video) => {
    const videoId = getYouTubeVideoId(video.youtubeUrl);
    return {
      _id: video._id,
      title: video.title,
      videoId,
      embedUrl: getEmbedUrl(videoId),
      youtubeUrl: video.youtubeUrl,
      description: video.description,
      featuredOnHomepage: video.featuredOnHomepage,
    };
  });

  return (
    <main className="flex flex-1 flex-col">
      <PageTitle
        title="Videos"
        action={
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-link"
          >
            YouTube channel
          </a>
        }
      />

      <section className="tone-ebony flex-1">
        <div className="wrap pt-10 pb-4 lg:pt-14">
          <VideoShowcase videos={videos} />

          <div className="mt-16 flex flex-wrap items-center gap-x-9 gap-y-6 lg:mt-24">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link"
            >
              More on YouTube
            </a>
            <Link href="/biography" className="arrow-link">
              Biography
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
