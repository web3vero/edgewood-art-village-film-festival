import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-pine-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-lg font-bold">
            Edgewood Art Village Independent Film Festival
          </p>
          <p className="mt-2 text-sm leading-relaxed text-cream/80">
            A new festival idea for the Edgewood neighborhood in Vero Beach,
            Florida. Dates, venues, and programming are still to be announced.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold tracking-wider uppercase">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay" href="/about">
                About the Village
              </Link>
            </li>
            <li>
              <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay" href="/call-for-films">
                Call for Films
              </Link>
            </li>
            <li>
              <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay" href="/schedule">
                Schedule
              </Link>
            </li>
            <li>
              <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay" href="/venue">
                Venue &amp; Visit
              </Link>
            </li>
            <li>
              <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay" href="/get-involved">
                Get Involved
              </Link>
            </li>
            <li>
              <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold tracking-wider uppercase">
            Related
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay"
                href="https://rosspower.com"
              >
                rosspower.com
              </a>
            </li>
            <li>
              <a
                className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-clay"
                href="https://verobeachartvillage.com"
              >
                verobeachartvillage.com
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-cream/80">
            Proposed domain edgewoodfilmfest.com is not yet registered. This
            site is a work in progress test build.
          </p>
        </div>
      </div>
      <div className="border-t border-cream/20">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-cream/70 sm:px-6">
          Edgewood Art Village Independent Film Festival, a test site. Not
          affiliated with the Vero Beach Film Festival.
        </p>
      </div>
    </footer>
  );
}
