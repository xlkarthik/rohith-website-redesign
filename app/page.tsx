import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import HomepageCarousel, {
  type CarouselSlide,
} from "@/components/homepage-carousel";
import HighlightsSlider, {
  type HighlightSlide,
} from "@/components/highlights-slider";
import PageWatermark from "@/components/page-watermark";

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

const featuredVideosQuery = `*[_type == "video" && featuredOnHomepage == true]
  | order(displayOrder asc) {
    _id,
    title,
    youtubeUrl,
    description,
    displayOrder
  }`;

const biographyIntroQuery = `*[_type == "biography"][0]{
  introduction
}`;

export default async function Home() {
  const [homepage, featuredVideos, biography] = await Promise.all([
    client.fetch(homepageQuery),
    client.fetch(featuredVideosQuery),
    client.fetch<{ introduction?: string } | null>(biographyIntroQuery),
  ]);

  const videoSlides: CarouselSlide[] = featuredVideos.map(
    (video: {
      _id: string;
      title: string;
      youtubeUrl: string;
      description?: string | null;
      displayOrder: number;
    }) => {
      let embedUrl: string | null = null;

      try {
        const parsedUrl = new URL(video.youtubeUrl);
        const videoId =
          parsedUrl.searchParams.get("v") ||
          (parsedUrl.hostname === "youtu.be"
            ? parsedUrl.pathname.slice(1).split("/")[0]
            : parsedUrl.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]);

        embedUrl = videoId
          ? `https://www.youtube.com/embed/${videoId}`
          : null;
      } catch {
        // Keep slide visible even if URL is malformed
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

  const firstTwoVideoSlides = videoSlides
    .filter((slide) => slide.displayOrder === 1 || slide.displayOrder === 2)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  const remainingVideoSlides = videoSlides.filter(
    (slide) => slide.displayOrder !== 1 && slide.displayOrder !== 2
  );

  const carouselSlides = [
    ...firstTwoVideoSlides,
    ...publicationSlide,
    ...remainingVideoSlides,
  ];

  const highlights: HighlightSlide[] = [
    ...(homepage?.featuredPostTitle && homepage?.featuredPostDescription
      ? [
          {
            id: "press-feature",
            excerpt: homepage.featuredPostDescription,
            source: homepage.featuredPostTitle,
            detail: "Featured Publication",
            href: homepage.featuredPostUrl,
            linkLabel: "Read Issue",
          },
        ]
      : []),
    {
      id: "royal-albert-hall",
      excerpt:
        "Performed at London’s iconic Royal Albert Hall as part of the Elena Cobb Star Prize Festival, and at Stevenson Hall, Royal Conservatoire of Scotland in Glasgow.",
      source: "Concert Stage Appearances",
      detail: "London & Glasgow",
    },
    {
      id: "diploma-distinction",
      excerpt:
        "Completed ABRSM Grade 8 Piano at fourteen and ARSM Diploma at fifteen, achieving Distinction in both — with repertoire spanning Liszt’s Mazeppa, Beethoven’s complete Moonlight Sonata and Rachmaninoff.",
      source: "ABRSM & ARSM Distinction",
      detail: "Classical Repertoire & Virtuosity",
    },
    {
      id: "oundle-awards",
      excerpt:
        "Winner of the Oundle U18 Piano Competition at the Oundle Music Festival and named Young Musician of the Year 2026.",
      source: "Competition Laureate",
      detail: "Oundle Music Festival · 2026 Award",
    },
  ];

  const heroImageUrl = homepage?.heroImage
    ? urlFor(homepage.heroImage).width(1800).fit("max").auto("format").url()
    : null;

  const belowHeroImageUrl = homepage?.imageBelowHero
    ? urlFor(homepage.imageBelowHero)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  return (
    <main className="flex-1 bg-black">
      {/* ================================================================
          BAND 1 — FULL-VIEWPORT CHIAROSCURO CONCERT STAGE HERO
         ================================================================ */}
      <section className="relative overflow-hidden bg-black">
        <div className="relative mx-auto flex min-h-[calc(100svh-64px)] max-w-[var(--page-width)] flex-col justify-between px-[var(--page-gutter)] pt-8 pb-12 lg:min-h-[calc(100svh-104px)] lg:pt-4 lg:pb-14">
          {heroImageUrl && (
            <div className="pointer-events-none relative mx-auto mb-6 aspect-[4/5] w-full max-w-[380px] overflow-hidden lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:mb-0 lg:aspect-auto lg:w-[56%] lg:max-w-none">
              <Image
                src={heroImageUrl}
                alt={
                  homepage?.heroImageAlt ||
                  "Rohith Varadarajan performing on a grand piano"
                }
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 56vw"
                className="object-cover object-top lg:object-right-top"
                fetchPriority="high"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35 lg:bg-gradient-to-r lg:from-black lg:via-black/30 lg:to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-20 lg:bg-gradient-to-l lg:from-black/75 lg:to-transparent"
              />
            </div>
          )}

          <div className="relative z-10 max-w-2xl min-w-0">
            <h1 className="hero-performer-name text-[clamp(2.25rem,6.4vw,5.4rem)]">
              Rohith
              <br />
              Varadarajan
            </h1>
          </div>

          <div className="relative z-10 mt-10 max-w-2xl min-w-0 lg:mt-auto lg:pt-20">
            <p className="font-sans text-[clamp(1.45rem,3.4vw,3.25rem)] font-bold uppercase leading-[1.06] tracking-[0.01em] text-white">
              Pianist &amp; Composer
            </p>

            <p
              className="mt-1.5 text-[clamp(1.4rem,3.1vw,2.85rem)] font-bold italic leading-[1.12] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-serif-accent), serif" }}
            >
              Classical, Jazz &amp; Beyond
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/videos"
                className="stage-cta text-base sm:text-xl lg:text-2xl"
              >
                Watch Performances
              </Link>

              <Link
                href="/biography"
                className="ghost-btn h-[48px] px-7 text-sm tracking-[0.14em] sm:h-[52px]"
              >
                Biography
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#1e1e1e] pt-5 text-[11px] font-light uppercase tracking-[0.2em] text-[var(--muted)] sm:text-xs">
              <span>Royal Albert Hall</span>
              <span aria-hidden="true" className="text-[var(--accent)]">
                ·
              </span>
              <span>Royal Conservatoire of Scotland</span>
              <span aria-hidden="true" className="text-[var(--accent)]">
                ·
              </span>
              <span>ARSM Distinction</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 2 — PRESS & HIGHLIGHTS SPOTLIGHT
         ================================================================ */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-20 pb-20 lg:pt-24 lg:pb-24">
        <PageWatermark eyebrow="Press & Accolades" title="Highlights" as="h2" />

        <div className="mt-10">
          <HighlightsSlider items={highlights} />
        </div>
      </section>

      {/* ================================================================
          BAND 3 — SELECTED PERFORMANCES & FEATURED PRESS
         ================================================================ */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pb-20 lg:pb-24">
        <PageWatermark
          eyebrow="Watch & Listen"
          title="Performances"
          as="h2"
          action={
            <Link
              href="/videos"
              className="editorial-link text-sm font-light uppercase tracking-[0.18em]"
            >
              All Performances
            </Link>
          }
        />

        <div className="mt-10">
          <HomepageCarousel slides={carouselSlides} />
        </div>
      </section>

      {/* ================================================================
          BAND 4 — THE ARTIST (CLEAN SIDE-BY-SIDE, ZERO OVERLAP)
         ================================================================ */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pb-24 lg:pb-32">
        <PageWatermark
          eyebrow="Artist Profile"
          title="The Artist"
          as="h2"
          action={
            <Link
              href="/biography"
              className="editorial-link text-sm font-light uppercase tracking-[0.18em]"
            >
              Full Biography
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between border border-[#1f1f1f] bg-[#121212] p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <div>
              <p
                className="text-xl italic text-[var(--accent)]"
                style={{ fontFamily: "var(--font-serif-accent), serif" }}
              >
                A Journey Shaped by Music
              </p>

              <p className="mt-6 border-l-2 border-[var(--accent)] pl-5 font-serif text-2xl italic leading-[1.45] text-[#dedede] sm:text-[1.7rem]">
                {biography?.introduction ||
                  "Pianist and composer exploring classical, jazz and pop repertoire since the age of five."}
              </p>

              <p className="mt-6 text-base font-light leading-[1.72] text-[var(--muted)] sm:text-lg">
                From early self-taught explorations of Einaudi and Yiruma to
                concert stages at London’s Royal Albert Hall and Glasgow’s
                Stevenson Hall, Rohith brings expressive depth, technical
                command and original composition together at the piano.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#222] pt-8">
              <Link href="/biography" className="stage-cta text-sm">
                Read Full Biography
              </Link>
              <Link
                href="/gallery"
                className="ghost-btn h-11 px-6 text-xs tracking-[0.16em]"
              >
                Explore Gallery
              </Link>
            </div>
          </div>

          {belowHeroImageUrl && (
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#1f1f1f] bg-[#0c0c0c] lg:col-span-5 lg:aspect-auto lg:min-h-[480px]">
              <Image
                src={belowHeroImageUrl}
                alt={
                  homepage?.imageBelowHeroAlt?.trim() ||
                  "Rohith Varadarajan holding his music award"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
