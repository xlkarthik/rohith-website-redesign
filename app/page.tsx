
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero section */}
      <section className="mx-auto grid min-h-[75vh] max-w-[var(--page-width)] items-center gap-12 px-[var(--page-gutter)] py-20 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col items-start">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
            Musician · Performer
          </p>

          <h1 className="max-w-xl text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Rohith
            <br />
            Varadarajan<span className="text-[var(--accent)]">.</span>
          </h1>

          <div className="my-8 h-px w-16 bg-[var(--accent)]" />

          <p className="max-w-md text-base leading-8 text-[var(--muted)]">
            Welcome to the official website of Rohith Varadarajan.
            Discover his music, performances and journey as an artist.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Link
              href="/biography"
              className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
            >
              Discover my story ↗
            </Link>

            <Link
              href="/videos"
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Watch performances ↗
            </Link>
          </div>
        </div>

        {/* Temporary artist photograph placeholder */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface)]">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="font-serif text-5xl text-[var(--accent)]">
              RV
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Artist portrait
            </p>
            <p className="text-xs text-[var(--muted)]">
              Photograph to be supplied
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            The artist
          </p>

          <div>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
              A journey told through music.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[var(--muted)]">
              More about Rohith, his musical background and artistic journey
              will be shared here.
            </p>
            <Link
              href="/biography"
              className="mt-8 inline-block border-b border-[var(--foreground)] pb-2 text-sm"
            >
              Read biography ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Featured videos */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Watch & listen
            </p>
            <h2 className="text-4xl md:text-5xl">
              Selected performances
            </h2>
          </div>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-sm"
          >
            Explore videos ↗
          </Link>
        </div>

        <div className="mt-10 flex aspect-video items-center justify-center bg-[var(--surface)]">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Featured performance to be added
          </p>
        </div>
      </section>
    </main>
  );
}
