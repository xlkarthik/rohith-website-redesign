import ArrowIcon from "@/components/arrow-icon";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

// Fetch the published Biography document from Sanity.
const biographyQuery = `*[_type == "biography"][0] {
  introduction,
  fullBiography,
  artistImage,
  artistImageAlt
}`;

// Defines the fields returned by the Sanity query.
type BiographyData = {
  introduction?: string;
  fullBiography?: string;
  artistImage?: {
    asset?: {
      _ref?: string;
      _type?: string;
    };
  };
  artistImageAlt?: string;
};

export default async function Biography() {
  // Retrieves the biography content from Sanity.
  const biography = await client.fetch<BiographyData | null>(
    biographyQuery
  );

  // Splits the full biography into individual paragraphs.
  const paragraphs =
    biography?.fullBiography
      ?.split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean) ?? [];

  // Generates an optimized image URL when a photograph is available.
  const artistImageUrl = biography?.artistImage
    ? urlFor(biography.artistImage)
        .width(1000)
        .fit("max")
        .auto("format")
        .url()
    : null;

  return (
    <main className="flex-1">
      {/* Page introduction */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
          The artist
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.95] tracking-tight md:text-8xl">
          The story behind
          <br />
          the music
        </h1>

        {biography?.introduction && (
          <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {biography.introduction}
          </p>
        )}
      </section>

      {/* Biography text on the left and artist photograph on the right */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] grid-cols-1 items-start gap-14 px-[var(--page-gutter)] py-28 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          {/* Full biography content */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              The journey
            </p>

            <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">
              A life shaped by music
            </h2>

            <div className="mt-10 space-y-7 text-lg leading-9 text-[var(--muted)]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Artist photograph */}
          {artistImageUrl && (
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden bg-[var(--surface)] md:sticky md:top-24">
              <Image
                src={artistImageUrl}
                alt={
                  biography?.artistImageAlt ||
                  "Rohith Varadarajan, pianist and composer"
                }
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-contain"
              />
            </div>
          )}
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Explore more of Rohith's work
          </p>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Watch performances <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}