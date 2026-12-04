import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import PageWatermark from "@/components/page-watermark";
import GalleryGrid, { type GalleryItem } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Concert stage photography and portraits from Rohith Varadarajan’s musical journey.",
};

const galleryQuery = `*[_type == "galleryImage" && defined(image)]
  | order(displayOrder asc, _createdAt desc) {
    _id,
    image,
    caption
  }`;

type SanityGalleryImage = {
  _id: string;
  image: {
    asset: {
      _ref: string;
    };
  };
  caption?: string | null;
};

export default async function Gallery() {
  const rawImages = await client.fetch<SanityGalleryImage[]>(galleryQuery);

  const items: GalleryItem[] = rawImages.map((item) => ({
    _id: item._id,
    thumbUrl: urlFor(item.image).width(960).fit("max").auto("format").url(),
    fullUrl: urlFor(item.image).width(2000).fit("max").auto("format").url(),
    caption: item.caption,
  }));

  return (
    <main className="flex-1 bg-black">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-12 pb-24 lg:pt-16 lg:pb-32">
        <PageWatermark
          eyebrow="Photo Collection"
          title="Gallery"
          as="h1"
          action={
            <span className="text-xs font-light uppercase tracking-[0.22em] text-[var(--muted)]">
              {items.length} Photographs · Click to enlarge
            </span>
          }
        />

        <div className="mt-10">
          <GalleryGrid items={items} />

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#1f1f1f] pt-10">
            <p className="text-base font-light text-[var(--muted)]">
              Experience Rohith’s performances on stage and in the studio.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/videos" className="stage-cta text-sm">
                Watch Videos
              </Link>
              <Link
                href="/biography"
                className="ghost-btn h-11 px-6 text-xs tracking-[0.16em]"
              >
                Read Biography
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
