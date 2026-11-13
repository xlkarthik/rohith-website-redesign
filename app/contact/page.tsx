import ArrowIcon from "@/components/arrow-icon";
import Link from "next/link";
import ContactForm from "@/components/contact-form";

export default function Contact() {
  return (
    <main className="flex-1">
      {/* Contact page introduction */}
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-28 md:py-32">
        <p className="mb-8 text-sm uppercase tracking-[0.25em] text-[var(--muted)]">
          Get in touch
        </p>

        <h1 className="max-w-4xl text-6xl leading-[0.98] tracking-tight md:text-8xl">
          Let's start
          <br />
          a conversation
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-9 text-[var(--muted)] md:text-xl">
          For performance enquiries, collaborations and other professional
          opportunities, get in touch.
        </p>
      </section>

      {/* Enquiry form and contact details */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto grid max-w-[var(--page-width)] grid-cols-1 gap-16 px-[var(--page-gutter)] py-20 md:grid-cols-[0.7fr_1.3fr] md:gap-24 md:py-28">
          <div>
            <p className="mb-6 text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
              Enquiries
            </p>

            <h2 className="text-4xl leading-tight md:text-5xl">
              Write to Rohith
            </h2>

            <a
              href="mailto:rohith.thepianist@gmail.com"
              className="mt-8 inline-block border-b border-[var(--border)] pb-2 text-base transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              rohith.thepianist@gmail.com
            </a>

            <div className="mt-10 flex flex-col items-start gap-5">
              <a
                href="https://www.instagram.com/rohithvaradarajan/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[var(--border)] pb-2 text-base transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mr-2 inline-block h-5 w-5 align-middle"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram <ArrowIcon />
              </a>

              <a
                href="https://www.youtube.com/@RohithVaradarajanOfficial"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[var(--border)] pb-2 text-base transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mr-2 inline-block h-5 w-5 align-middle"
                >
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
                YouTube <ArrowIcon />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-14">
          <p className="text-base text-[var(--muted)]">
            Discover more of Rohith's work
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
