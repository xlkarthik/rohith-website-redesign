import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import PageTitle from "@/components/page-title";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rohith Varadarajan for concert bookings, collaborations, or enquiries.",
};

const channels = [
  {
    name: "Instagram",
    handle: "@rohithvaradarajan",
    href: "https://www.instagram.com/rohithvaradarajan/",
  },
  {
    name: "YouTube",
    handle: "RohithVaradarajanOfficial",
    href: "https://www.youtube.com/@RohithVaradarajanOfficial",
  },
];

export default function Contact() {
  return (
    <main className="flex flex-1 flex-col">
      <PageTitle
        title="Contact"
        note="For bookings, collaborations, or general enquiries."
      />

      <section className="tone-ivory flex-1">
        <div className="wrap grid grid-cols-1 gap-x-20 gap-y-16 py-14 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <h2 className="label text-muted">Write a message</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <h2 className="label text-muted">Email</h2>
            <a
              href="mailto:rohith.thepianist@gmail.com"
              className="prose-link mt-4 inline-block text-[1.45rem] break-all"
            >
              rohith.thepianist@gmail.com
            </a>

            <h2 className="label mt-14 text-muted">Elsewhere</h2>
            <ul className="mt-4 border-t border-rule">
              {channels.map((channel) => (
                <li key={channel.name} className="border-b border-rule">
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5"
                  >
                    <span className="display text-[2.6rem] transition-colors group-hover:text-accent">
                      {channel.name}
                    </span>
                    <span className="text-muted">{channel.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
