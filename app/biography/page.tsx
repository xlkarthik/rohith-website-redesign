import Link from "next/link";

export default function Biography() {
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

      {/* Artist biography */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] gap-16 px-[var(--page-gutter)] py-24 md:grid-cols-2 md:items-start">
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

            <p className="mt-8 leading-8 text-[var(--muted)]">
              A closer look at Rohith's musical background, influences
              and artistic identity.
            </p>

            <p className="mt-6 leading-8 text-[var(--muted)]">
              His complete biography and personal story will be
              featured here once the details are provided.
            </p>
          </div>
        </div>
      </section>

      {/* Musical journey */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            The journey
          </p>

          <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">
            A life shaped by music.
          </h2>

          <p className="mt-8 max-w-2xl leading-8 text-[var(--muted)]">
            The milestones, experiences and inspirations that have
            shaped Rohith's journey as a musician will be presented here.
          </p>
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