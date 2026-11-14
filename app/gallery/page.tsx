import Image from "next/image";
import ArrowIcon from "@/components/arrow-icon";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

const galleryQuery = `*[_type == "galleryImage" && defined(image)]
  | order(displayOrder asc, _createdAt desc) {
    _id,
    image,
    caption
  }`;

type GalleryImage = {
  _id: string;
  image: {
    asset: {
      _ref: string;
    };
  };
  caption?: string | null;
};

export default async function Gallery() {
  const images = await client.fetch<GalleryImage[]>(galleryQuery);

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
          Moments in music
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.95] tracking-tight md:text-8xl">
          A closer
          <br />
          look
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          A collection of photographs from Rohith Varadarajan’s musical journey.
        </p>
      </section>

      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Photo collection
          </p>

          <h2 className="text-4xl md:text-5xl">
            Gallery
          </h2>

          {images.length > 0 ? (
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((item) => (
                <figure key={item._id}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[var(--surface)]">
                    <Image
                      src={urlFor(item.image).width(900).fit("max").auto("format").url()}
                      alt={item.caption || "Rohith Varadarajan"}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  {item.caption && (
                    <figcaption className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-16 border-t border-[var(--border)] py-12">
              <p className="text-sm text-[var(--muted)]">
                Photographs will be added here.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Discover Rohith’s performances.
          </p>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Watch videos <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
