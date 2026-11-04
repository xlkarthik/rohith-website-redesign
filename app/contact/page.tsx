import Link from "next/link";

export default function Contact() {
  return (
    <main className="flex-1">
      {/* Page introduction */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-24">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
          Get in touch
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.95] tracking-tight md:text-8xl">
          Let's start
          <br />
          a conversation.
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          For performance enquiries, collaborations and other
          professional opportunities, get in touch.
        </p>
      </section>

      {/* Contact information */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] gap-16 px-[var(--page-gutter)] py-24 md:grid-cols-2">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Contact
            </p>

            <h2 className="text-4xl leading-tight md:text-5xl">
              Connect with Rohith.
            </h2>

            <p className="mt-8 max-w-md leading-8 text-[var(--muted)]">
              Whether you have a performance enquiry, a collaboration
              proposal or simply want to get in touch, further contact
              details will be available here.
            </p>
          </div>

          <div className="border-t border-[var(--border)]">
            <div className="border-b border-[var(--border)] py-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Email
              </p>
              <p className="mt-4 text-lg text-[var(--muted)]">
                Contact email to be supplied
              </p>
            </div>

            <div className="border-b border-[var(--border)] py-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Social media
              </p>
              <p className="mt-4 text-lg text-[var(--muted)]">
                Social links to be supplied
              </p>
            </div>

            <div className="border-b border-[var(--border)] py-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Enquiries
              </p>
              <p className="mt-4 text-lg text-[var(--muted)]">
                Performance & collaborations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-12">
          <p className="text-sm text-[var(--muted)]">
            Discover more of Rohith's work.
          </p>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-sm transition-colors hover:text-[var(--accent)]"
          >
            Explore performances ↗
          </Link>
        </div>
      </section>
    </main>
  );
}