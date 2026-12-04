import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact-form";
import PageWatermark from "@/components/page-watermark";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rohith Varadarajan for concert engagements, collaborations and musical enquiries.",
};

export default function Contact() {
  return (
    <main className="flex-1 bg-black">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-12 pb-24 lg:pt-16 lg:pb-32">
        <PageWatermark eyebrow="Get in Touch" title="Contact" as="h1" />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="border border-[#1f1f1f] bg-[#121212] p-8 sm:p-12 lg:col-span-7">
            <p className="mb-10 border-l-2 border-[var(--accent)] pl-5 font-serif text-xl italic leading-relaxed text-[#dedede] sm:text-2xl">
              For performance engagements, collaborations and professional
              enquiries, please complete the form below.
            </p>

            <ContactForm />
          </div>

          <aside className="flex flex-col justify-between gap-10 border border-[#1f1f1f] bg-[#121212] p-8 sm:p-10 lg:col-span-5">
            <div>
              <p
                className="text-xl italic text-[var(--accent)]"
                style={{ fontFamily: "var(--font-serif-accent), serif" }}
              >
                Direct Correspondence
              </p>

              <p className="mt-4 text-base font-light leading-relaxed text-[var(--muted)]">
                Prefer to write directly? Send an email regarding concert
                bookings, press features, or artistic collaborations.
              </p>

              <div className="mt-6">
                <span className="block text-xs font-light uppercase tracking-[0.22em] text-[var(--dim)]">
                  Email
                </span>
                <a
                  href="mailto:rohith.thepianist@gmail.com"
                  className="editorial-link mt-2 text-lg font-normal tracking-[0.02em] text-white sm:text-xl"
                >
                  rohith.thepianist@gmail.com
                </a>
              </div>

              <div className="mt-10 border-t border-[#222] pt-8">
                <span className="block text-xs font-light uppercase tracking-[0.22em] text-[var(--dim)]">
                  Follow
                </span>

                <div className="mt-5 space-y-4">
                  <a
                    href="https://www.instagram.com/rohithvaradarajan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-wrap items-center justify-between gap-2 border border-[#262626] bg-[#0c0c0c] px-5 py-4 transition-colors duration-300 hover:border-[var(--accent)]"
                  >
                    <span className="flex items-center gap-3">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 shrink-0 text-[var(--accent)]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="4" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="0.8"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                      <span className="text-base font-light uppercase tracking-[0.12em] text-white">
                        Instagram
                      </span>
                    </span>
                    <span className="text-xs font-light text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                      @rohithvaradarajan
                    </span>
                  </a>

                  <a
                    href="https://www.youtube.com/@RohithVaradarajanOfficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-wrap items-center justify-between gap-2 border border-[#262626] bg-[#0c0c0c] px-5 py-4 transition-colors duration-300 hover:border-[var(--accent)]"
                  >
                    <span className="flex items-center gap-3">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 shrink-0 text-[var(--accent)]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      >
                        <rect x="2.5" y="5" width="19" height="14" rx="3.5" />
                        <path
                          d="m10 9 5 3-5 3z"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                      <span className="text-base font-light uppercase tracking-[0.12em] text-white">
                        YouTube
                      </span>
                    </span>
                    <span className="text-xs font-light text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                      Official Channel
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-[#222] pt-6">
              <Link
                href="/videos"
                className="ghost-btn h-11 w-full text-xs tracking-[0.16em]"
              >
                Explore Performances
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
