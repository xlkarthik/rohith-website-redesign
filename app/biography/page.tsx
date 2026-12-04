import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import PageWatermark from "@/components/page-watermark";

export const metadata: Metadata = {
  title: "Biography",
  description: "Biography of pianist and composer Rohith Varadarajan.",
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

export default async function Biography() {
  const biography = await client.fetch<BiographyData | null>(biographyQuery);

  const paragraphs =
    biography?.fullBiography
      ?.split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean) ?? [];

  const artistImageUrl = biography?.artistImage
    ? urlFor(biography.artistImage)
        .width(1200)
        .fit("max")
        .auto("format")
        .url()
    : null;

  return (
    <main className="flex-1 bg-[#0a0a0a]">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-14 pb-24 lg:pt-20 lg:pb-32">
        <PageWatermark
          title="Biography"
          as="h1"
          action={
            <Link href="/videos" className="text-link text-sm">
              Videos
            </Link>
          }
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {biography?.introduction && (
              <p className="mb-10 border-l border-white/25 pl-6 font-serif text-2xl font-light leading-[1.45] text-[#f3f3f1] sm:text-[1.75rem]">
                {biography.introduction}
              </p>
            )}

            <div className="max-w-[62ch] space-y-6 text-[15.5px] leading-[1.85] text-[#a0a09e]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-[var(--hairline-soft)] pt-8 text-sm">
              <Link href="/videos" className="text-link">
                Watch performances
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

          {artistImageUrl && (
            <div className="lg:sticky lg:top-12 lg:col-span-5">
              <div className="photo-blend-soft aspect-[3/4] w-full">
                <Image
                  src={artistImageUrl}
                  alt={
                    biography?.artistImageAlt ||
                    "Rohith Varadarajan, pianist and composer"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top brightness-[0.95]"
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
