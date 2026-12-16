import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/#top" },
  { label: "Explore", href: "/explore" },
  { label: "Resources", href: "/explore" },
  { label: "Contact", href: "/assistant" },
  { label: "Privacy", href: "/settings/privacy" },
  { label: "Terms", href: "/settings/privacy#terms" },
];

export function Footer() {
  return (
    <footer className="w-full bg-surface py-12">
      <div className="mx-auto flex max-w-editorial flex-col gap-8 px-6 lg:px-page-margin">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-outline pb-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <Link
              className="font-display text-headline-sm text-on-surface"
              href="/"
            >
              PSYKAI
            </Link>
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Decode. Discover. Evolve.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:gap-8"
          >
            {footerLinks.map((link) => (
              <Link
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-body-sm text-on-surface-variant">
            © 2026 PSYKAI. Curated Behavioural Science &amp; Psychological Cinema
            Archive.
          </p>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            Psychology &amp; Behavioural Archive
          </span>
        </div>
      </div>
    </footer>
  );
}
