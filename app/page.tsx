import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import Depth from "@/components/depth";
import KeyboardBand from "@/components/keyboard-band";
import PerformanceReel, {
  type ReelVideo,
} from "@/components/performance-reel";
import { getEmbedUrl, getYouTubeVideoId } from "@/lib/youtube";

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
    description
  }`;

const biographyIntroQuery = `*[_type == "biography"][0]{
  introduction
}`;

type FeaturedVideo = {
  _id: string;
  title: string;
  youtubeUrl: string;
  description?: string | null;
};

export default async function Home() {
  const [homepage, featuredVideos, biography] = await Promise.all([
    client.fetch(homepageQuery),
    client.fetch<FeaturedVideo[]>(featuredVideosQuery),
    client.fetch<{ introduction?: string } | null>(biographyIntroQuery),
  ]);

  const reelVideos: ReelVideo[] = featuredVideos.map((video) => {
    const videoId = getYouTubeVideoId(video.youtubeUrl);
    return {
      _id: video._id,
      title: video.title,
      description: video.description,
      videoId,
      embedUrl: getEmbedUrl(videoId),
    };
  });

  const heroImageUrl = homepage?.heroImage
    ? urlFor(homepage.heroImage).width(1400).fit("max").auto("format").url()
    : null;

  const aboutImageUrl = homepage?.imageBelowHero
    ? urlFor(homepage.imageBelowHero)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  const pressImageUrl = homepage?.featuredPostImage
    ? urlFor(homepage.featuredPostImage)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  return (
    <main className="flex-1">
      {/* Hero: portrait, name, and the keyboard along the bottom edge */}
      <section className="tone-ebony">
        <Depth className="flex min-h-[calc(100svh-var(--header-h))] flex-col">
          <div className="wrap relative z-10 flex flex-1 flex-col">
            <div className="hero-stack relative flex flex-1 flex-col justify-end">
              {heroImageUrl && (
                <div className="hero-photo hero-fade relative -mb-[16%] aspect-[4/5] w-full sm:-mb-[22%] md:absolute md:inset-y-0 md:right-0 md:mb-0 md:aspect-auto md:w-[31%]">
                  <Image
                    src={heroImageUrl}
                    alt={
                      homepage?.heroImageAlt ||
                      "Rohith Varadarajan at the piano"
                    }
                    fill
                    preload
                    sizes="(max-width: 768px) 92vw, 32vw"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <h1 className="hero-name display pointer-events-none relative md:order-2">
                <span className="line">
                  <span>Rohith</span>
                </span>{" "}
                <span className="line">
                  <span>Varadarajan</span>
                </span>
              </h1>

              <div className="hero-fade relative pt-7 pb-10 md:order-1 md:max-w-[56%] md:pt-10 md:pb-9">
                <p className="max-w-[21ch] text-[clamp(1.45rem,2.5vw,2.3rem)] leading-[1.2]">
                  Playing classical, jazz, and contemporary piano.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-6">
                  <Link href="/videos" className="key-btn">
                    Watch performances
                  </Link>
                  <Link href="/biography" className="arrow-link">
                    Biography
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-keys relative">
            <KeyboardBand />
          </div>
        </Depth>
      </section>

      {/* Selected performances */}
      {reelVideos.length > 0 && (
        <section className="tone-ivory">
          <div className="wrap py-14 sm:py-20 lg:py-28">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <h2 className="display text-[clamp(2.9rem,7.4vw,6.75rem)]">
                Selected performances
              </h2>
              <Link href="/videos" className="arrow-link mb-2">
                All videos
              </Link>
            </div>

            <div className="mt-8 sm:mt-12 lg:mt-16">
              <PerformanceReel videos={reelVideos} />
            </div>
          </div>
        </section>
      )}

      {/* Press */}
      {homepage?.featuredPostTitle && (
        <section className="tone-ebony overflow-x-clip">
          <div className="wrap grid grid-cols-1 items-center gap-x-16 gap-y-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-y-14 lg:py-32">
            {pressImageUrl && (
              <Depth className="tilt lg:col-span-5">
                <a
                  href={homepage.featuredPostUrl || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read ${homepage.featuredPostTitle}`}
                  className="paper relative mx-auto block aspect-[3/4] w-[78%] max-w-[380px] bg-ivory"
                >
                  <Image
                    src={pressImageUrl}
                    alt={
                      homepage.featuredPostImageAlt ||
                      homepage.featuredPostTitle
                    }
                    fill
                    sizes="(max-width: 1024px) 78vw, 380px"
                    className="object-cover object-top"
                  />
                </a>
              </Depth>
            )}

            <div
              className={pressImageUrl ? "lg:col-span-7" : "lg:col-span-12"}
            >
              <h2 className="label text-muted">In the press</h2>

              <h3 className="display mt-5 text-[clamp(3rem,6.4vw,5.75rem)]">
                {homepage.featuredPostTitle}
              </h3>

              {homepage.featuredPostDescription && (
                <p className="mt-7 max-w-[46ch] text-[1.2rem] leading-[1.55] text-muted">
                  {homepage.featuredPostDescription}
                </p>
              )}

              {homepage.featuredPostUrl && (
                <a
                  href={homepage.featuredPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link mt-9"
                >
                  Read issue
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      <section className="tone-ivory">
        <div className="wrap grid grid-cols-1 items-center gap-x-16 gap-y-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-y-14 lg:py-32">
          <div className="lg:col-span-7">
            <h2 className="label text-muted">About</h2>

            <p className="mt-6 text-[clamp(1.75rem,3.1vw,2.8rem)] leading-[1.2] tracking-[-0.01em]">
              {biography?.introduction ||
                "Pianist and composer playing classical, pop, and jazz."}
            </p>

            <div className="mt-11 flex flex-wrap items-center gap-x-9 gap-y-6">
              <Link href="/biography" className="key-btn">
                Read full biography
              </Link>
              <Link href="/gallery" className="arrow-link">
                Gallery
              </Link>
              <Link href="/contact" className="arrow-link">
                Contact
              </Link>
            </div>
          </div>

          {aboutImageUrl && (
            <Depth className="tilt lg:col-span-5">
              <div className="tilt-body tilt-shadow relative mx-auto aspect-[4/5] w-full max-w-[460px]">
                <Image
                  src={aboutImageUrl}
                  alt={
                    homepage?.imageBelowHeroAlt?.trim() ||
                    "Rohith Varadarajan holding his music award"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
            </Depth>
          )}
        </div>
      </section>
    </main>
  );
}
