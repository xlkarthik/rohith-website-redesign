import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact-form";
import PageWatermark from "@/components/page-watermark";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rohith Varadarajan for concert bookings, collaborations, or enquiries.",
};

export default function Contact() {
  return (
    <main className="flex-1 bg-[#0a0a0a]">
      <section className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] pt-14 pb-24 lg:pt-20 lg:pb-32">
        <PageWatermark
          title="Contact"
          subtitle="For bookings, collaborations, or general enquiries."
          as="h1"
        />

        <div className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="flex flex-col justify-between gap-12 border-t border-[var(--hairline-soft)] pt-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
            <div className="space-y-10">
              <div>
                <p className="text-xs text-[#7a7a78]">Email</p>
                <a
                  href="mailto:rohith.thepianist@gmail.com"
                  className="text-link mt-3 break-all font-serif text-2xl font-light"
                >
                  rohith.thepianist@gmail.com
                </a>
              </div>

              <div>
                <p className="text-xs text-[#7a7a78]">Social</p>

                <ul className="mt-4 divide-y divide-[var(--hairline-soft)] border-t border-[var(--hairline-soft)]">
                  <li className="py-4">
                    <a
                      href="https://www.instagram.com/rohithvaradarajan/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="font-serif text-xl text-[#f3f3f1] transition-opacity group-hover:opacity-75">
                        Instagram
                      </span>
                      <span className="text-xs text-[#7a7a78] transition-colors group-hover:text-[#f3f3f1]">
                        @rohithvaradarajan
                      </span>
                    </a>
                  </li>

                  <li className="py-4">
                    <a
                      href="https://www.youtube.com/@RohithVaradarajanOfficial"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="font-serif text-xl text-[#f3f3f1] transition-opacity group-hover:opacity-75">
                        YouTube
                      </span>
                      <span className="text-xs text-[#7a7a78] transition-colors group-hover:text-[#f3f3f1]">
                        RohithVaradarajanOfficial
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-[var(--hairline-soft)] pt-6 text-sm">
              <Link href="/videos" className="text-link">
                Watch performances
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
