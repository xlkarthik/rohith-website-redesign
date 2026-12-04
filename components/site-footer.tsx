import Link from "next/link";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--hairline-soft)] bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-[var(--page-width)] flex-col gap-6 px-[var(--page-gutter)] py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="font-serif text-xl text-[#f3f3f1] transition-opacity hover:opacity-80"
          >
            Rohith Varadarajan
          </Link>
          <p className="mt-1 text-xs text-[#666664]">
            © {currentYear} Rohith Varadarajan
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-[#8e8e8c]">
          <a
            href="mailto:rohith.thepianist@gmail.com"
            className="transition-colors hover:text-[#f3f3f1]"
          >
            rohith.thepianist@gmail.com
          </a>
          <a
            href="https://www.instagram.com/rohithvaradarajan/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f3f3f1]"
          >
            Instagram
          </a>
          <a
            href="https://www.youtube.com/@RohithVaradarajanOfficial"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f3f3f1]"
          >
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}
