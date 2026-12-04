import Link from "next/link";

const pages = [
  { label: "Biography", href: "/biography" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="tone-ebony mt-auto">
      <div className="wrap pt-20 pb-10 lg:pt-28">
        <p className="label text-muted">
          Bookings, collaborations and enquiries
        </p>

        <div className="footer-stack mt-5">
          <a
            href="mailto:rohith.thepianist@gmail.com"
            className="footer-email display block transition-colors hover:text-accent"
          >
            rohith.thepianist@gmail.com
          </a>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-rule pt-7 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="label text-muted transition-colors hover:text-fg"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <a
                href="https://www.instagram.com/rohithvaradarajan/"
                target="_blank"
                rel="noopener noreferrer"
                className="label text-muted transition-colors hover:text-fg"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@RohithVaradarajanOfficial"
                target="_blank"
                rel="noopener noreferrer"
                className="label text-muted transition-colors hover:text-fg"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-8 text-[0.95rem] text-faint">
          © {currentYear} Rohith Varadarajan
        </p>
      </div>
    </footer>
  );
}
