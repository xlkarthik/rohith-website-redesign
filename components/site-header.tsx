"use client";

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
    return (
        <header className="w-full border-b border-[var(--border)]">
            <div className="mx-auto flex max-w-[var(--page-width)] items-center justify-between px-[var(--page-gutter)] py-7">
                <Link
                    href="/"
                    className="font-serif text-2xl font-medium tracking-tight"
                    aria-label="Rohith Varadarajan home"
                >
                    <TrebleClefIcon />
                </Link>

                <nav aria-label="Main navigation">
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
            </div>
        </header>
    );
}
