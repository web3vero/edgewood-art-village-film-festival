"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/about", label: "About the Village" },
  { href: "/call-for-films", label: "Call for Films" },
  { href: "/schedule", label: "Schedule" },
  { href: "/venue", label: "Venue & Visit" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="border-b-2 border-pine bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
        >
          <span className="block font-display text-xl leading-tight font-bold text-pine sm:text-2xl">
            Edgewood Art Village
          </span>
          <span className="block text-xs font-semibold tracking-[0.18em] text-clay uppercase sm:text-sm">
            Independent Film Festival
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex flex-wrap items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`rounded-sm px-3 py-2 text-sm font-semibold transition-colors hover:bg-parchment hover:text-clay-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
                    pathname === link.href
                      ? "bg-parchment text-clay-deep underline decoration-2 underline-offset-4"
                      : "text-pine"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="rounded-sm border border-pine px-3 py-2 text-sm font-semibold text-pine hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-pine/20 lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-sm px-2 py-3 text-base font-semibold hover:bg-parchment hover:text-clay-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
                    pathname === link.href ? "text-clay-deep" : "text-pine"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
