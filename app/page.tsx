
import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
// Client component responsible for carousel navigation and slide display.
import HomepageCarousel, {
  type CarouselSlide,
} from "@/components/homepage-carousel";

// Fetch homepage images and featured publication details together.
const homepageQuery = `*[_type == "homePage"][0]{
  heroImage,
  heroImageAlt,
  imageBelowHero,
  imageBelowHeroAlt,
  featuredPostTitle,
  featuredPostImage,
  featuredPostImageAlt,
  featuredPostDescription,
  featuredPostUrl
}`;

// Fetch selected videos and their display order for the homepage carousel.
const featuredVideosQuery = `*[_type == "video" && featuredOnHomepage == true]
  | order(displayOrder asc) {
    _id,
    title,
    youtubeUrl,
    description,
    displayOrder
  }`;


export default async function Home() {
// Fetch homepage content and selected videos in parallel.
const [homepage, featuredVideos] = await Promise.all([
  client.fetch(homepageQuery),
  client.fetch(featuredVideosQuery),
]);
  // Convert selected videos into the format expected by the carousel.
  const videoSlides: CarouselSlide[] = featuredVideos.map(
    (video: {
      _id: string;
      title: string;
      youtubeUrl: string;
      description?: string | null;
      displayOrder: number;
    }) => {
      let embedUrl: string | null = null;

      // Extract the YouTube video ID safely from the stored URL.
      try {
        const parsedUrl = new URL(video.youtubeUrl);
              // Support standard YouTube, shortened, embed, and Shorts URLs.
        const videoId =
          parsedUrl.searchParams.get("v") ||
          (parsedUrl.hostname === "youtu.be"
            ? parsedUrl.pathname.slice(1).split("/")[0]
            : parsedUrl.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]);

        embedUrl = videoId
          ? `https://www.youtube.com/embed/${videoId}`
          : null;
      } catch {
        // Invalid URLs remain visible as a slide without an embedded player.
      }

      return {
        _id: video._id,
        displayOrder: video.displayOrder,
        type: "video",
        title: video.title,
        description: video.description,
        embedUrl,
      };
    }
  );

  // Add the publication only when it has a title and an external URL.
  const publicationSlide: CarouselSlide[] =
    homepage?.featuredPostTitle && homepage?.featuredPostUrl
      ? [
          {
            _id: "featured-publication",
            type: "publication",
            title: homepage.featuredPostTitle,
            description: homepage.featuredPostDescription,
            imageUrl: homepage.featuredPostImage
              ? urlFor(homepage.featuredPostImage)
                  .width(1200)
                  .fit("max")
                  .auto("format")
                  .url()
              : null,
            imageAlt: homepage.featuredPostImageAlt,
            href: homepage.featuredPostUrl,
          },
        ]
      : [];

    // Sort the first two videos, place the publication third, and Interstellar fourth.
  const firstTwoVideoSlides = videoSlides
    .filter((slide) => slide.displayOrder === 1 || slide.displayOrder === 2)
    .sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );

  // Keep the video with display order 4 as the final carousel slide.
  const interstellarVideoSlides = videoSlides.filter(
    (slide) => slide.displayOrder === 4
  );

  // Build the homepage carousel in the requested four-slide order.
  const carouselSlides = [
    ...firstTwoVideoSlides,
    ...publicationSlide,
    ...interstellarVideoSlides,
  ];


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
        
        {/* Displays the selected videos and featured publication in one carousel. */}
        <HomepageCarousel slides={carouselSlides} />
  
      </section>
    </main>
  );
}
