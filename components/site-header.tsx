"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Biography", href: "/biography" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isMenuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="tone-ebony relative z-40">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        {/* The home page sets the name in the hero, so the header carries the role instead. */}
        {isHome ? (
          <p className="label text-muted">Pianist &amp; Composer</p>
        ) : (
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="display text-[1.7rem] leading-none tracking-[0.03em] transition-colors hover:text-accent"
          >
            Rohith Varadarajan
          </Link>
        )}

        <nav className="hidden md:block" aria-label="Main navigation">
          <ul className="flex items-center gap-10">
            {navigation.map((item) => {
              const isActive = pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`label relative block py-2 transition-colors ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[3px] bg-felt"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="label -mr-2 px-2 py-3 md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isMenuOpen && (
        <div className="lid-scene fixed inset-x-0 top-[var(--header-h)] bottom-0 md:hidden">
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lid flex h-full flex-col justify-between overflow-y-auto bg-bg px-[var(--gutter)] pt-6 pb-10"
          >
            <ul className="border-t border-rule">
              {[{ label: "Home", href: "/" }, ...navigation].map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                      className={`display flex items-center justify-between py-4 text-[3.4rem] ${
                        isActive ? "text-fg" : "text-muted"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-[3px] w-10 bg-felt"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <a
              href="mailto:rohith.thepianist@gmail.com"
              className="mt-10 text-muted"
            >
              rohith.thepianist@gmail.com
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
