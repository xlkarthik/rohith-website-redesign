import Link from "next/link";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[#1a1a1a] bg-black">
      <div className="mx-auto grid max-w-[var(--page-width)] grid-cols-1 items-center gap-8 px-[var(--page-gutter)] py-10 md:grid-cols-4">
        {/* Column 1: Copyright */}
        <p className="text-sm font-light tracking-[0.04em] text-[var(--muted)]">
          © {currentYear} | Rohith Varadarajan
        </p>

        {/* Column 2: Sharp Ghost CTA */}
        <div className="md:justify-self-center">
          <Link
            href="/contact"
            className="ghost-btn h-10 px-6 text-xs tracking-[0.14em]"
          >
            Enquiries
          </Link>
        </div>

        {/* Column 3: Centered Monochrome Social Icons */}
        <div className="flex items-center gap-6 md:justify-self-center">
          <a
            href="https://www.instagram.com/rohithvaradarajan/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rohith Varadarajan on Instagram"
            className="text-[var(--muted)] transition-colors duration-300 hover:text-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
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
          </a>

          <a
            href="https://www.youtube.com/@RohithVaradarajanOfficial"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rohith Varadarajan on YouTube"
            className="text-[var(--muted)] transition-colors duration-300 hover:text-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              <rect x="2.5" y="5" width="19" height="14" rx="3.5" />
              <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
            </svg>
          </a>

          <a
            href="mailto:rohith.thepianist@gmail.com"
            aria-label="Email Rohith Varadarajan"
            className="text-[var(--muted)] transition-colors duration-300 hover:text-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="5" width="18" height="14" />
              <path d="m3 6 9 7 9-7" />
            </svg>
          </a>
        </div>

        {/* Column 4: Subtle Role Signature */}
        <p className="text-xs font-light uppercase tracking-[0.24em] text-[var(--dim)] md:text-right">
          Pianist · Composer
        </p>
      </div>
    </footer>
  );
}
