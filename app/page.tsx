
import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

const homepageQuery = `*[_type == "homePage"][0]{
  heroImage,
  heroImageAlt,
  imageBelowHero,
  imageBelowHeroAlt
}`;
const featuredVideoQuery = `*[_type == "video" && featuredOnHomepage == true][0]{
  _id,
  title,
  youtubeUrl,
  description
}`;

function getYouTubeEmbedUrl(url: string) {
  const videoId =
    new URL(url).searchParams.get("v") ||
    url.match(/youtu\.be\/([^?&]+)/)?.[1] ||
    url.match(/youtube\.com\/(?:embed|shorts)\/([^?&]+)/)?.[1];

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}

export default async function Home() {
  const [homepage, featuredVideo] = await Promise.all([
  client.fetch(homepageQuery),
  client.fetch(featuredVideoQuery),
]);
  return (
    <main className="flex-1">
      {/* Hero section */}
      <section className="mx-auto grid min-h-[75vh] max-w-[var(--page-width)] items-center gap-12 px-[var(--page-gutter)] py-20 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col items-start">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
            Musician · Performer
          </p>

          <h1 className="max-w-xl text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Rohith
            <br />
            Varadarajan<span className="text-[var(--accent)]">.</span>
          </h1>

          <div className="my-8 h-px w-16 bg-[var(--accent)]" />

          <p className="max-w-md text-base leading-8 text-[var(--muted)]">
            Welcome to the official website of Rohith Varadarajan.
            Discover his music, performances and journey as an artist.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Link
              href="/biography"
              className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
            >
              Discover my story ↗
            </Link>

            <Link
              href="/videos"
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Watch performances ↗
            </Link>
          </div>
        </div>

        {/* Artist photograph from Sanity */}
<div className="relative aspect-[4/3] w-full overflow-hidden">
  {homepage?.heroImage && (
    <Image
      src={urlFor(homepage.heroImage)
  .width(500)
  .fit("max")
  .auto("format")
  .url()}
      alt={homepage.heroImageAlt || "Rohith Varadarajan performing on a grand piano"}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-contain"
      fetchPriority="high"
    />
  )}
</div>
      </section>

            {/* Trophy photograph from Sanity */}
      {homepage?.imageBelowHero && (
        <section className="border-t border-[var(--border)]">
                 <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-16">
            <div className="mx-auto w-full max-w-[320px]">
              <Image
                src={urlFor(homepage.imageBelowHero)
                  .width(400)
                  .fit("max")
                  .auto("format")
                  .url()}
                alt={
                  homepage.imageBelowHeroAlt?.trim() ||
                  "Rohith Varadarajan holding his award"
                }
                width={1200}
                height={1600}
                sizes="320px"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>
      )}

      {/* Introduction */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            The artist
          </p>

          <div>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
              A journey told through music.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[var(--muted)]">
              More about Rohith, his musical background and artistic journey
              will be shared here.
            </p>
            <Link
              href="/biography"
              className="mt-8 inline-block border-b border-[var(--foreground)] pb-2 text-sm"
            >
              Read biography ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Featured videos */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Watch & listen
            </p>
            <h2 className="text-4xl md:text-5xl">
              Selected performances
            </h2>
          </div>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-sm"
          >
            Explore videos ↗
          </Link>
        </div>

        <div className="mt-10 aspect-video bg-[var(--surface)]">
  {featuredVideo && getYouTubeEmbedUrl(featuredVideo.youtubeUrl) ? (
    <iframe
      src={getYouTubeEmbedUrl(featuredVideo.youtubeUrl)!}
      title={featuredVideo.title}
      className="h-full w-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      loading="lazy"
    />
  ) : (
    <div className="flex h-full items-center justify-center">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
        Featured performance to be added
      </p>
    </div>
  )}
</div>
      </section>
    </main>
  );
}
