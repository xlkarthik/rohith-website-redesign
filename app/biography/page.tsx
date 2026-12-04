import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import PageWatermark from "@/components/page-watermark";

export const metadata: Metadata = {
  title: "Biography",
  description:
    "Biography of Rohith Varadarajan — pianist and composer performing classical, jazz and pop repertoire.",
};

const biographyQuery = `*[_type == "biography"][0] {
  introduction,
  fullBiography,
  artistImage,
  artistImageAlt
}`;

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

const careerHighlights = [
  {
    label: "Concert Venues",
    value:
      "Royal Albert Hall (Elena Cobb Star Prize Festival, London) · Stevenson Hall, Royal Conservatoire of Scotland (Glasgow)",
  },
  {
    label: "Diplomas & Distinctions",
    value:
      "ABRSM Grade 8 Piano with Distinction (age 14) · ARSM Diploma with Distinction (age 15)",
  },
  {
    label: "Competitions & Awards",
    value:
      "Oundle U18 Piano Competition Winner · Young Musician of the Year 2026 · BPSE & EPTA Competitor",
  },
  {
    label: "Selected Repertoire",
    value:
      "Liszt — Mazeppa · Beethoven — Complete Moonlight Sonata · Rachmaninoff — Prelude in G major",
  },
];

export default async function Biography() {
  const biography = await client.fetch<BiographyData | null>(biographyQuery);

  const paragraphs =
    biography?.fullBiography
      ?.split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean) ?? [];

  const firstGroup = paragraphs.slice(0, 3);
  const secondGroup = paragraphs.slice(3);

  const artistImageUrl = biography?.artistImage
    ? urlFor(biography.artistImage)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  return (
    <main className="flex-1 bg-black">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-12 pb-24 lg:pt-16 lg:pb-32">
        <PageWatermark
          eyebrow="Artist Profile"
          title="Biography"
          as="h1"
          action={
            <Link
              href="/videos"
              className="editorial-link text-sm font-light uppercase tracking-[0.18em]"
            >
              Watch Performances
            </Link>
          }
        />

        {/* Row 1: Clean side-by-side bio card + unclipped artist portrait */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="border border-[#1f1f1f] bg-[#121212] p-8 sm:p-12 lg:col-span-7 lg:p-14">
            {biography?.introduction && (
              <p className="mb-8 border-l-2 border-[var(--accent)] pl-5 font-serif text-2xl italic leading-[1.45] text-[#dedede] sm:text-[1.65rem]">
                {biography.introduction}
              </p>
            )}

            <div className="space-y-6 text-lg font-light leading-[1.7] text-[#a3a3a3] lg:text-[1.18rem]">
              {firstGroup.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {artistImageUrl && (
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#1f1f1f] bg-[#0a0a0a] lg:col-span-5 lg:aspect-auto lg:min-h-[540px]">
              <Image
                src={artistImageUrl}
                alt={
                  biography?.artistImageAlt ||
                  "Rohith Varadarajan, pianist and composer"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          )}
        </div>

        {/* Row 2: Milestones ledger + Continuation biography in matching card language */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <aside className="border border-[#1f1f1f] bg-[#121212] p-8 sm:p-10 lg:col-span-5">
            <p
              className="text-xl italic text-[var(--accent)]"
              style={{ fontFamily: "var(--font-serif-accent), serif" }}
            >
              Milestones &amp; Repertoire
            </p>

            <dl className="mt-7 divide-y divide-[#222]">
              {careerHighlights.map((item) => (
                <div key={item.label} className="py-5 first:pt-0 last:pb-0">
                  <dt className="text-xs font-normal uppercase tracking-[0.2em] text-white">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-base font-light leading-relaxed text-[var(--muted)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="flex flex-col justify-between border border-[#1f1f1f] bg-[#121212] p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <div className="space-y-6 text-lg font-light leading-[1.7] text-[#a3a3a3] lg:text-[1.18rem]">
              {secondGroup.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#222] pt-8">
              <Link href="/videos" className="stage-cta text-sm">
                Watch Performances
              </Link>
              <Link
                href="/gallery"
                className="ghost-btn h-11 px-6 text-xs tracking-[0.16em]"
              >
                Photo Gallery
              </Link>
              <Link
                href="/contact"
                className="ghost-btn h-11 px-6 text-xs tracking-[0.16em]"
              >
                Enquiries
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
