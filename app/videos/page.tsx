import ArrowIcon from "@/components/arrow-icon";
import Link from "next/link";
import { client } from "@/sanity/lib/client";

// Show only the original four videos on the Videos page.
const videosQuery = `*[_type == "video" && featuredOnHomepage != true]
  | order(displayOrder asc)[0...4] {
    _id,
    title,
    youtubeUrl,
    description
  }`;

function getYouTubeEmbedUrl(url: string) {
  const videoId = new URL(url).searchParams.get("v") ||
    url.match(/youtu\.be\/([^?&]+)/)?.[1] ||
    url.match(/youtube\.com\/(?:embed|shorts)\/([^?&]+)/)?.[1];

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}

type Video = {
  _id: string;
  title: string;
  youtubeUrl: string;
  description?: string | null;
};

export default async function Videos() {
  const videos = await client.fetch<Video[]>(videosQuery);
  return (
    <main className="flex-1">
      {/* Page introduction */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
          Watch & listen
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.95] tracking-tight md:text-8xl">
          Music in
          <br />
          motion
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          Explore performances, recordings and selected musical moments
          from Rohith Varadarajan.
        </p>
      </section>



      {/* Video gallery */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Video collection
          </p>

          <h2 className="text-4xl md:text-5xl">
            More performances
          </h2>

          <div className="mt-16 grid gap-14 md:grid-cols-2">
  {videos.map((video) => {
    const embedUrl = getYouTubeEmbedUrl(video.youtubeUrl);

    return (
      <div key={video._id}>
        <div className="aspect-video bg-[var(--surface)]">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title.replace(/\.$/, "")}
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

        <h3 className="mt-6 text-2xl md:text-3xl">
          {video.title.replace(/\.$/, "")}
        </h3>

        {video.description && (
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">
            {video.description}
          </p>
        )}
      </div>
    );
  })}
</div>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Discover the artist behind the music.
          </p>

          <Link
            href="/biography"
            className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Read biography <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}