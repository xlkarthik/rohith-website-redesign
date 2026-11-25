"use client";

import { useState } from "react";
import Link from "next/link";
import TrebleClefIcon from "@/components/treble-clef-icon";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Biography", href: "/biography" },
    { label: "Gallery", href: "/gallery" },
    { label: "Videos", href: "/videos" },
    { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="w-full border-b border-[var(--border)]">
            <div className="mx-auto max-w-[var(--page-width)] px-[var(--page-gutter)] py-7">
                <div className="flex items-center justify-between">
                    <Link
                        href="/"
                        className="font-serif text-2xl font-medium tracking-tight"
                        aria-label="Rohith Varadarajan home"
                    >
                        <TrebleClefIcon />
                    </Link>

                    <nav className="hidden md:block" aria-label="Main navigation">
                        <ul className="flex items-center gap-10 md:gap-12">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-base text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center text-[var(--foreground)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:hidden"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-main-navigation"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="h-7 w-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                        >
                            {isMenuOpen ? (
                                <path d="M6 6l12 12M18 6L6 18" />
                            ) : (
                                <path d="M4 7h16M4 12h16M4 17h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {isMenuOpen && (
                    <nav
                        id="mobile-main-navigation"
                        className="pt-6 md:hidden"
                        aria-label="Mobile navigation"
                    >
                        <ul className="flex flex-col gap-5">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block py-1 text-base text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>
        </header>
    );
}
