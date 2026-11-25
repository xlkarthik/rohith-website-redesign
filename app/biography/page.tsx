import ArrowIcon from "@/components/arrow-icon";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

// Fetch the published Biography document from Sanity.
const biographyQuery = `*[_type == "biography"][0] {
  fullBiography,
  artistImage,
  artistImageAlt
}`;

// Defines the fields returned by the Sanity query.
type BiographyData = {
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
      {/* Biography text on the left and artist photograph on the right */}
      <section>
        <div className="mx-auto grid max-w-[var(--page-width)] grid-cols-1 items-stretch gap-14 px-[var(--page-gutter)] py-28 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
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
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface)] md:mt-9 md:aspect-auto">
              <Image
                src={artistImageUrl}
                alt={
                  biography?.artistImageAlt ||
                  "Rohith Varadarajan, pianist and composer"
                }
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Navigation */}
      <section>
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Explore more of Rohith&apos;s work
          </p>

          <Link
            href="/videos"
            className="pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Watch performances <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}