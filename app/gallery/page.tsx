import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import PageWatermark from "@/components/page-watermark";
import GalleryGrid, { type GalleryItem } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of pianist and composer Rohith Varadarajan.",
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
    <main className="flex-1 bg-[#0a0a0a]">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-14 pb-24 lg:pt-20 lg:pb-32">
        <PageWatermark
          title="Gallery"
          as="h1"
          action={
            <span className="text-xs text-[#7a7a78]">
              Click any photo to enlarge
            </span>
          }
        />

        <div className="mt-14">
          <GalleryGrid items={items} />

          <div className="mt-20 flex flex-wrap items-center gap-8 border-t border-[var(--hairline-soft)] pt-10 text-sm">
            <Link href="/videos" className="text-link">
              Videos
            </Link>
            <Link
              href="/biography"
              className="text-[#8e8e8c] transition-colors hover:text-[#f3f3f1]"
            >
              Biography
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
