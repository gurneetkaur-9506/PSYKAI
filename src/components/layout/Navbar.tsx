"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const navigation = [
  { label: "Explore", href: "/explore" },
  { label: "Topics", href: "/topics" },
  { label: "Collections", href: "/collections" },
  { label: "My Library", href: "/library" },
  { label: "Ask PSYKAI", href: "/assistant" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-outline bg-surface">
      <div className="mx-auto flex h-20 max-w-editorial items-center justify-between gap-4 px-5 sm:px-6 lg:px-page-margin">
        <div className="flex items-center gap-3">
          <button
            aria-controls="mobile-nav-drawer"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-outline text-on-surface transition-colors hover:border-highlight-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <Icon className="h-5 w-5" name={menuOpen ? "close" : "menu"} />
          </button>
          <Link
            className="font-display text-headline-sm tracking-tight text-on-surface transition-colors hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
            href="/"
            onClick={closeMenu}
          >
            PSYKAI
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigation.map((item) => (
            <Link
              className="border-b border-transparent py-1 text-body-md text-on-surface-variant transition-colors hover:border-highlight-red hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
          <details className="group relative">
            <summary className="cursor-pointer list-none border-b border-transparent py-1 text-body-md text-on-surface-variant transition-colors hover:border-highlight-red hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red">
              Account
            </summary>
            <div className="absolute right-0 top-full z-40 mt-3 flex min-w-56 flex-col border border-outline bg-surface-container p-2">
              {[
                { label: "Personalised home", href: "/home" },
                { label: "Profile", href: "/profile" },
                { label: "Account settings", href: "/settings" },
                { label: "Recommendation preferences", href: "/settings/recommendations" },
                { label: "Privacy & security", href: "/settings/privacy" },
              ].map((item) => (
                <Link
                  className="px-3 py-2 text-body-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
                  href={item.href}
                  key={item.href}
                  onClick={(event) => {
                    event.currentTarget.closest("details")?.removeAttribute("open");
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            className="hidden px-3 py-2 text-label-lg text-on-surface-variant transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red sm:inline-flex"
            href="/login"
          >
            Sign In
          </Link>
          <Button asChild variant="default">
            <Link href="/signup">Join Free</Link>
          </Button>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex flex-col gap-1 border-t border-outline bg-surface-container-low px-5 py-4 md:hidden"
        hidden={!menuOpen}
        id="mobile-nav-drawer"
      >
        {navigation.map((item) => (
          <Link
            className="border-b border-outline-variant py-3 text-body-md text-on-surface transition-colors hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
            href={item.href}
            key={item.label}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
        <Link
          className="border-b border-outline-variant py-3 text-body-md text-on-surface transition-colors hover:text-ivory"
          href="/profile"
          onClick={closeMenu}
        >
          Profile
        </Link>
        <Link
          className="border-b border-outline-variant py-3 text-body-md text-on-surface transition-colors hover:text-ivory"
          href="/home"
          onClick={closeMenu}
        >
          Personalised home
        </Link>
        <Link
          className="border-b border-outline-variant py-3 text-body-md text-on-surface transition-colors hover:text-ivory"
          href="/settings"
          onClick={closeMenu}
        >
          Settings
        </Link>
        <Link
          className="py-3 text-body-md text-on-surface-variant hover:text-on-surface"
          href="/login"
          onClick={closeMenu}
        >
          Sign In
        </Link>
      </nav>
    </header>
  );
}
