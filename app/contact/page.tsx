import ArrowIcon from "@/components/arrow-icon";
import Link from "next/link";
import ContactForm from "@/components/contact-form";

export default function Contact() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
        <p className="mb-8 text-sm uppercase tracking-[0.25em] text-[var(--muted)]">
          Get in touch
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.98] tracking-tight md:text-8xl">
          Let&apos;s start
          <br />
          a conversation
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-9 text-[var(--muted)] md:text-xl">
          For performance enquiries, collaborations and other professional
          opportunities, get in touch.
        </p>
      </section>

      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] grid-cols-1 gap-14 px-[var(--page-gutter)] py-20 md:py-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)] lg:gap-20">
          <div>
            <h2 className="mb-10 text-2xl tracking-tight md:text-3xl">
              Send a message
            </h2>

            <ContactForm />

            <p className="mt-10 text-base leading-8 text-[var(--muted)]">
              Or Contact via Email :{" "}
              <a
                href="mailto:rohith.thepianist@gmail.com"
                className="border-b border-[var(--border)] pb-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                rohith.thepianist@gmail.com
              </a>
            </p>
          </div>

          <aside className="h-fit border border-[var(--border)] p-8 md:p-10">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
              Stay connected
            </p>

            <h2 className="mb-5 text-2xl tracking-tight md:text-3xl">
              Connect with Rohith
            </h2>

            <p className="mb-10 text-base leading-8 text-[var(--muted)]">
              Follow along for music, performances and updates.
            </p>

            <div className="space-y-6">
              <a
                href="https://www.instagram.com/rohithvaradarajan/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border-b border-[var(--border)] pb-6 transition-colors hover:border-[var(--accent)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 shrink-0 text-[var(--accent)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
                <span className="flex-1 text-base">Instagram</span>
                <span className="text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                  ↗
                </span>
              </a>

              <a
                href="https://www.youtube.com/@RohithVaradarajanOfficial"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border-b border-[var(--border)] pb-6 transition-colors hover:border-[var(--accent)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 shrink-0 text-[var(--accent)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                >
                  <rect x="2.5" y="5" width="19" height="14" rx="4" />
                  <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
                </svg>
                <span className="flex-1 text-base">YouTube</span>
                <span className="text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                  ↗
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-14">
          <p className="text-base text-[var(--muted)]">
            Discover more of Rohith&apos;s work
          </p>

          <Link
            href="/videos"
            className="border-b border-[var(--foreground)] pb-2 text-base transition-colors hover:text-[var(--accent)]"
          >
            Explore performances <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
