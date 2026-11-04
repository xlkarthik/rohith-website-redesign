import Link from "next/link";

export default function Videos() {
  return (
    <main className="flex-1">
      {/* Page introduction */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
          Watch & listen
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.95] tracking-tight md:text-8xl">
          Music in
          <br />
          motion.
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          Explore performances, recordings and selected musical moments
          from Rohith Varadarajan.
        </p>
      </section>

      {/* Featured performance */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Featured performance
          </p>

          <div className="flex aspect-video items-center justify-center bg-[var(--surface)]">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Featured YouTube video to be supplied
            </p>
          </div>

          <h2 className="mt-8 text-3xl md:text-4xl">
            Featured performance title
          </h2>

          <p className="mt-3 text-sm text-[var(--muted)]">
            Video description to be supplied.
          </p>
        </div>
      </section>

      {/* Video gallery */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Video collection
          </p>

          <h2 className="text-4xl md:text-5xl">
            More performances.
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {[1, 2, 3, 4].map((video) => (
              <div key={video}>
                <div className="flex aspect-video items-center justify-center bg-[var(--surface)]">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                    Video {video}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl">
                  Performance title
                </h3>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  Video details to be supplied.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Discover the artist behind the music.
          </p>

          <Link
            href="/biography"
            className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Read biography ↗
          </Link>
        </div>
      </section>
    </main>
  );
}