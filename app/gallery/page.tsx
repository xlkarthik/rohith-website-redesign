import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import GalleryGrid, { type GalleryItem } from "@/components/gallery-grid";
import PageTitle from "@/components/page-title";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of pianist and composer Rohith Varadarajan.",
};

const galleryQuery = `*[_type == "galleryImage" && defined(image)]
  | order(displayOrder asc, _createdAt desc) {
    _id,
    image,
    caption,
    "dimensions": image.asset->metadata.dimensions {
      width,
      height,
      aspectRatio
    }
  }`;

type SanityGalleryImage = {
  _id: string;
  image: {
    asset: {
      _ref: string;
    };
  };
  caption?: string | null;
  dimensions?: {
    width?: number;
    height?: number;
    aspectRatio?: number;
  } | null;
};

export default async function Gallery() {
  const rawImages = await client.fetch<SanityGalleryImage[]>(galleryQuery);

  const items: GalleryItem[] = rawImages.map((item) => ({
    _id: item._id,
    thumbUrl: urlFor(item.image).width(1400).fit("max").auto("format").url(),
    fullUrl: urlFor(item.image).width(2200).fit("max").auto("format").url(),
    caption: item.caption,
    aspectRatio: item.dimensions?.aspectRatio ?? 0.75,
  }));

  return (
    <main className="flex flex-1 flex-col">
      <PageTitle title="Gallery" />

      <section className="tone-ivory flex-1">
        <div className="wrap py-12 lg:py-20">
          <GalleryGrid items={items} />

          <div className="mt-16 flex flex-wrap items-center gap-x-9 gap-y-6 lg:mt-24">
            <Link href="/videos" className="arrow-link">
              Videos
            </Link>
            <Link href="/biography" className="arrow-link">
              Biography
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
