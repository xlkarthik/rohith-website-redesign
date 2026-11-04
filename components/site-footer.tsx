export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-[var(--page-width)] flex-col gap-4 px-[var(--page-gutter)] py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--muted)]">
          © {currentYear} Rohith Varadarajan. All rights reserved.
        </p>

        <p className="text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
          Musician · Performer
        </p>
      </div>
    </footer>
  );
}