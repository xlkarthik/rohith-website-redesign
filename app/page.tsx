import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import HomepageCarousel, {
  type CarouselSlide,
} from "@/components/homepage-carousel";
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

  const heroImageUrl = homepage?.heroImage
    ? urlFor(homepage.heroImage).width(1600).fit("max").auto("format").url()
    : null;

  const belowHeroImageUrl = homepage?.imageBelowHero
    ? urlFor(homepage.imageBelowHero)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  const featuredPostImageUrl = homepage?.featuredPostImage
    ? urlFor(homepage.featuredPostImage)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  return (
    <main className="flex-1 bg-[#0a0a0a]">
      {/* Hero */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.14em] text-[#8e8e8c]">
              Pianist &amp; Composer
            </p>

            <h1 className="mt-4 font-serif text-[clamp(3.1rem,6.6vw,5.5rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#f3f3f1]">
              Rohith
              <br />
              Varadarajan
            </h1>

            <p className="mt-7 max-w-md text-[15px] leading-[1.8] text-[#9a9a98] sm:text-base">
              Playing classical, jazz, and contemporary piano.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-8 text-[14px]">
              <Link href="/videos" className="text-link">
                Watch performances
              </Link>

              <Link
                href="/biography"
                className="text-[#8e8e8c] transition-colors hover:text-[#f3f3f1]"
              >
                Biography
              </Link>
            </div>
          </div>

          {heroImageUrl && (
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="photo-blend-hero mx-auto aspect-[4/5] w-full max-w-[460px] lg:ml-auto lg:mr-0 lg:max-w-[500px]">
                <Image
                  src={heroImageUrl}
                  alt={
                    homepage?.heroImageAlt ||
                    "Rohith Varadarajan performing on a grand piano"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover object-top brightness-[0.96]"
                  fetchPriority="high"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Selected Performances */}
      <section className="border-t border-[var(--hairline-soft)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-20 lg:py-28">
          <PageWatermark
            title="Selected Performances"
            as="h2"
            action={
              <Link href="/videos" className="text-link text-sm">
                All videos
              </Link>
            }
          />

          <div className="mt-10">
            <HomepageCarousel slides={videoSlides} />
          </div>
        </div>
      </section>

      {/* Press Feature */}
      {homepage?.featuredPostTitle && (
        <section className="border-t border-[var(--hairline-soft)]">
          <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-20 lg:py-28">
            <PageWatermark title="In the Press" as="h2" />

            <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {featuredPostImageUrl && (
                <div className="lg:col-span-5">
                  <a
                    href={homepage.featuredPostUrl || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="photo-blend-soft group block aspect-[4/3] w-full"
                    aria-label={`Read ${homepage.featuredPostTitle}`}
                  >
                    <Image
                      src={featuredPostImageUrl}
                      alt={
                        homepage.featuredPostImageAlt ||
                        homepage.featuredPostTitle
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-opacity duration-500 group-hover:opacity-90"
                    />
                  </a>
                </div>
              )}

              <div
                className={
                  featuredPostImageUrl ? "lg:col-span-7" : "lg:col-span-12"
                }
              >
                <h3 className="font-serif text-3xl font-light text-[#f3f3f1] sm:text-4xl">
                  {homepage.featuredPostTitle}
                </h3>

                {homepage.featuredPostDescription && (
                  <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-[#9a9a98]">
                    {homepage.featuredPostDescription}
                  </p>
                )}

                {homepage.featuredPostUrl && (
                  <div className="mt-7">
                    <a
                      href={homepage.featuredPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link text-sm"
                    >
                      Read issue
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* About */}
      <section className="border-t border-[var(--hairline-soft)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-20 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-xs text-[#7a7a78]">About</p>

              <p className="mt-5 font-serif text-3xl font-light leading-[1.35] text-[#f3f3f1] sm:text-4xl">
                {biography?.introduction ||
                  "Pianist and composer playing classical, pop, and jazz."}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8 text-sm">
                <Link href="/biography" className="text-link">
                  Read full biography
                </Link>
                <Link
                  href="/gallery"
                  className="text-[#8e8e8c] transition-colors hover:text-[#f3f3f1]"
                >
                  Gallery
                </Link>
                <Link
                  href="/contact"
                  className="text-[#8e8e8c] transition-colors hover:text-[#f3f3f1]"
                >
                  Contact
                </Link>
              </div>
            </div>

            {belowHeroImageUrl && (
              <div className="lg:col-span-5">
                <div className="photo-blend-soft aspect-[3/4] w-full">
                  <Image
                    src={belowHeroImageUrl}
                    alt={
                      homepage?.imageBelowHeroAlt?.trim() ||
                      "Rohith Varadarajan holding his music award"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top brightness-[0.94]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
