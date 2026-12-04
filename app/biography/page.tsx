import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import Depth from "@/components/depth";
import PageTitle from "@/components/page-title";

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
    <main className="flex flex-1 flex-col">
      <PageTitle title="Biography" />

      <section className="tone-ivory flex-1">
        <div className="wrap grid grid-cols-1 gap-x-16 gap-y-12 py-14 lg:grid-cols-12 lg:py-24">
          {artistImageUrl && (
            <div className="lg:col-span-5">
              <Depth className="tilt lg:sticky lg:top-12">
                <div className="tilt-body tilt-shadow relative mx-auto aspect-[4/5] w-full max-w-[520px]">
                  <Image
                    src={artistImageUrl}
                    alt={
                      biography?.artistImageAlt ||
                      "Rohith Varadarajan, pianist and composer"
                    }
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </Depth>
            </div>
          )}

          <div className={artistImageUrl ? "lg:col-span-7" : "lg:col-span-12"}>
            {biography?.introduction && (
              <p className="max-w-[30ch] text-[clamp(1.65rem,2.7vw,2.4rem)] leading-[1.2] tracking-[-0.01em] italic">
                {biography.introduction}
              </p>
            )}

            <div className="bio-text mt-11 max-w-[60ch] space-y-6 text-[1.2rem] leading-[1.66]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-9 gap-y-6">
              <Link href="/videos" className="key-btn">
                Watch performances
              </Link>
              <Link href="/gallery" className="arrow-link">
                Gallery
              </Link>
              <Link href="/contact" className="arrow-link">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
