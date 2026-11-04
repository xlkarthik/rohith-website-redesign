import Link from "next/link";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Biography", href: "/biography" },
    { label: "Videos", href: "/videos" },
    { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
    return (
        <header className="w-full border-b border-[var(--border)]">
            <div className="mx-auto flex max-w-[var(--page-width)] items-center justify-between px-[var(--page-gutter)] py-6">
                <Link
                    href="/"
                    className="font-serif text-2xl font-medium tracking-tight"
                >
                    Rohith Varadarajan
                </Link>

                <nav aria-label="Main navigation">
                    <ul className="flex items-center gap-8">
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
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