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

      {/* Enquiry form */}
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
              href="mailto:Rohith.thepianist@gmail.com"
              className="mt-8 inline-block border-b border-[var(--border)] pb-2 text-base transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Rohith.thepianist@gmail.com
            </a>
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
