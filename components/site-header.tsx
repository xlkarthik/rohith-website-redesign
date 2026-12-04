"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Biography", href: "/biography" },
  { label: "Gallery", href: "/gallery" },
  { label: "Videos", href: "/videos" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="relative z-40 w-full bg-[#121212] lg:bg-black">
      <div className="mx-auto flex h-16 max-w-[var(--page-width)] items-center justify-between px-[var(--page-gutter)] lg:h-[104px]">
        {/* Brand wordmark: visible on mobile & all subpages; hidden on desktop home where hero displays performer name */}
        <div
          className={`flex min-w-0 flex-col transition-opacity duration-300 ${
            isHome ? "lg:pointer-events-none lg:opacity-0" : "opacity-100"
          }`}
        >
          <Link
            href="/"
            className="truncate font-sans text-xl font-normal leading-none tracking-[0.01em] text-white transition-colors hover:text-[var(--accent)] sm:text-2xl lg:text-[2.25rem]"
            aria-label="Rohith Varadarajan home"
          >
            Rohith Varadarajan
          </Link>

          {!isHome && (
            <div className="mt-2 hidden items-center gap-2.5 lg:flex">
              <span
                className="inline-flex h-3 items-end gap-[2px]"
                aria-hidden="true"
              >
                <span
                  className="eq-bar w-[2px] bg-[var(--accent)]"
                  style={{ height: "100%", animationDelay: "0ms" }}
                />
                <span
                  className="eq-bar w-[2px] bg-[var(--accent)]"
                  style={{ height: "70%", animationDelay: "350ms" }}
                />
                <span
                  className="eq-bar w-[2px] bg-[var(--accent)]"
                  style={{ height: "90%", animationDelay: "700ms" }}
                />
                <span
                  className="eq-bar w-[2px] bg-[var(--accent)]"
                  style={{ height: "55%", animationDelay: "1050ms" }}
                />
              </span>
              <span className="text-[11px] font-light uppercase tracking-[0.26em] text-[var(--muted)]">
                Pianist &amp; Composer
              </span>
            </div>
          )}
        </div>

        {/* Desktop navigation */}
        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className="flex items-center gap-12 xl:gap-16">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-active={isActive ? "true" : "false"}
                    aria-current={isActive ? "page" : undefined}
                    className="nav-link-shrink text-[1.15rem] font-light uppercase leading-none tracking-[0.04em]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-white transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] lg:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 block h-[1.5px] w-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-[1.5px] w-full bg-current transition-opacity duration-200 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-[1.5px] w-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile overlay dropdown */}
      {isMenuOpen && (
        <nav
          id="mobile-main-navigation"
          className="absolute left-0 top-16 z-50 w-full border-t border-[#222] bg-black/95 px-[var(--page-gutter)] py-8 backdrop-blur-sm lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col items-start gap-6">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-active={isActive ? "true" : "false"}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className="nav-link-shrink text-xl font-light uppercase tracking-[0.06em]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
