import ArrowIcon from "@/components/arrow-icon";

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
      <section className="mx-auto grid max-w-[var(--page-width)] items-stretch gap-6 px-[var(--page-gutter)] pt-16 pb-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20 md:pt-20 md:pb-16">
        <div className="flex flex-col items-start md:order-2">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
            Musician · Performer
          </p>

          <h1 className="max-w-xl text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Rohith
            <br />
            Varadarajan
          </h1>



          <p className="mt-16 max-w-md text-base leading-8 text-[var(--muted)]">
            Welcome to the official website of Rohith Varadarajan.
            Discover his music, performances and journey as an artist.
          </p>

          <div className="mt-10 flex flex-nowrap items-center gap-8">
            <Link
              href="/biography"
              className="inline-flex shrink-0 items-center gap-2 text-sm transition-colors hover:text-[var(--accent)]"
            >
              Discover my story <ArrowIcon />
            </Link>

            <Link
              href="/videos"
              className="inline-flex shrink-0 items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Watch performances <ArrowIcon />
            </Link>
          </div>
        </div>

        {/* Artist photograph from Sanity */}
<div className="relative aspect-[2/3] w-full overflow-hidden md:order-1 md:h-[min(60vw,calc(100svh-100px))] md:w-[min(40vw,calc((100svh-100px)*2/3))] md:justify-self-start md:aspect-auto md:translate-x-6">
  {homepage?.heroImage && (
    <Image
      src={urlFor(homepage.heroImage)
  .width(1600)
  .fit("max")
  .auto("format")
  .url()}
      alt={homepage.heroImageAlt || "Rohith Varadarajan performing on a grand piano"}
      fill
      sizes="(max-width: 768px) 90vw, 40vw"
      className="object-contain md:object-left"
      fetchPriority="high"
    />
  )}
</div>
      </section>

  

      {/* Featured videos */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-12 pb-28">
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
            className="pb-2 text-sm"
          >
            Explore videos <ArrowIcon />
          </Link>
        </div>
        
        {/* Displays the selected videos and featured publication in one carousel. */}
        <HomepageCarousel slides={carouselSlides} />
  
      </section>
    </main>
  );
}
