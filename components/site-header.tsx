"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Biography", href: "/biography" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-[var(--hairline-soft)] bg-[#0a0a0a]">
      <div className="mx-auto flex h-16 max-w-[var(--page-width)] items-center justify-between gap-6 px-[var(--page-gutter)] lg:h-20">
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="min-w-0 truncate font-serif text-[22px] font-normal tracking-[0.01em] text-[#f3f3f1] transition-opacity hover:opacity-80 sm:text-2xl"
        >
          Rohith Varadarajan
        </Link>

        {/* Quiet desktop navigation */}
        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className="flex items-center gap-9">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`pb-1 text-[13px] font-normal tracking-[0.03em] transition-colors ${
                      isActive
                        ? "border-b border-[#f3f3f1] text-[#f3f3f1]"
                        : "text-[#8e8e8c] hover:text-[#f3f3f1]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Minimal mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-end text-[#f3f3f1] transition-opacity hover:opacity-75 lg:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 block h-[1px] w-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-[1px] w-full bg-current transition-all duration-300 ${
                isMenuOpen ? "top-1.5 -rotate-45" : "top-2.5"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Minimal mobile menu */}
      {isMenuOpen && (
        <nav
          id="mobile-main-navigation"
          className="border-t border-[var(--hairline-soft)] bg-[#0a0a0a] px-[var(--page-gutter)] py-8 lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-5">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`inline-block pb-1 font-serif text-2xl transition-colors ${
                      isActive
                        ? "border-b border-[#f3f3f1] text-[#f3f3f1]"
                        : "text-[#8e8e8c] hover:text-[#f3f3f1]"
                    }`}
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
