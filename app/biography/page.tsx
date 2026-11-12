
import Link from "next/link";
import { client } from "@/sanity/lib/client";

// Fetch the published Biography document from Sanity.
const biographyQuery = `*[_type == "biography"][0] {
  introduction,
  fullBiography
}`;

// Defines the fields returned by the Sanity query.
type BiographyData = {
  introduction?: string;
  fullBiography?: string;
};

export default async function Biography() {
  // Retrieves the biography content from Sanity.
  const biography = await client.fetch<BiographyData | null>(
    biographyQuery
  );

  // Splits the full biography into individual paragraphs.
  const paragraphs = biography?.fullBiography
    ?.split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean) ?? [];

  return (
    <main className="flex-1">
      {/* Page introduction */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
          The artist
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.95] tracking-tight md:text-8xl">
          The story behind
          <br />
          the music.
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          Discover the person, passion and journey behind the music of
          Rohith Varadarajan.
        </p>
      </section>

      {/* Artist biography and introduction */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] gap-16 px-[var(--page-gutter)] py-24 md:grid-cols-2 md:items-start">
          {/* Photograph placeholder until the image is finalized. */}
          <div className="flex aspect-[4/5] items-center justify-center bg-[var(--surface)]">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Artist photograph to be supplied
            </p>
          </div>

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Biography
            </p>

            <h2 className="text-4xl leading-tight md:text-5xl">
              Rohith Varadarajan
            </h2>

            {biography?.introduction && (
              <p className="mt-8 leading-8 text-[var(--muted)]">
                {biography.introduction}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Full biography from Sanity */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            The journey
          </p>

          <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">
            A life shaped by music.
          </h2>

          <div className="mt-8 max-w-3xl space-y-6 leading-8 text-[var(--muted)]">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Explore more of Rohith's work.
          </p>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Watch performances ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
