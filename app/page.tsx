import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Home",
  description:
    "The Edgewood Art Village Independent Film Festival is a new festival idea for the historic Edgewood neighborhood in Vero Beach, Florida. Work in progress, dates to be announced.",
};

const FACTS = [
  {
    term: "Established",
    value: "1916",
    note: "The neighborhood dates to 1916.",
  },
  {
    term: "Where",
    value: "14th to 20th Avenues, 18th to 20th Streets",
    note: "West of downtown Vero Beach, Florida.",
  },
  {
    term: "Mural canvas",
    value: "11 alleyways",
    note: "Ross Power is turning the neighborhood’s alleyways into mural opportunities.",
  },
  {
    term: "Status",
    value: "Being rezoned",
    note: "Edgewood is being rezoned as a Cultural Arts Village.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-pine/20 bg-pine text-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-xs font-bold tracking-[0.2em] text-ochre-light uppercase">
            Vero Beach, Florida
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-bold sm:text-6xl">
            Independent film, rooted in a real neighborhood.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">
            The Edgewood Art Village Independent Film Festival is a new idea:
            bring independent filmmakers into the historic Edgewood
            neighborhood, where sculptor Ross Power and a growing community of
            artists are building the Vero Beach Art Village, gallery by
            gallery, studio by studio, alley by alley.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/call-for-films"
              className="rounded-sm bg-clay px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-clay-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre"
            >
              Call for Films
            </Link>
            <Link
              href="/about"
              className="rounded-sm border border-cream/60 px-5 py-3 text-base font-semibold text-cream transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre"
            >
              About the Village
            </Link>
          </div>
          <p className="mt-6 text-sm text-cream/70">
            Dates, venues, films, and tickets are still to be announced.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHeading title="Edgewood, in brief">
          <p>
            The festival grows out of a place with a real history and a real
            plan, not a borrowed brand. Here is what is already true about
            Edgewood.
          </p>
        </SectionHeading>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <div
              key={fact.term}
              className="rounded-md border border-pine/25 bg-white px-5 py-5"
            >
              <dt className="text-xs font-bold tracking-wider text-clay-deep uppercase">
                {fact.term}
              </dt>
              <dd className="mt-2 font-display text-xl leading-snug font-bold text-pine">
                {fact.value}
              </dd>
              <dd className="mt-2 text-sm leading-relaxed text-ink/75">
                {fact.note}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-pine/20 bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <SectionHeading title="The vision">
            <p>
              Screen independent films where art is already being made: in
              galleries, studios, and outdoor spaces across a walkable
              neighborhood. Pair screenings with the artists who live and work
              in Edgewood, and give filmmakers an audience that knows the
              place, not just the program.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 md:grid-cols-3">
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Films in the village
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Screenings planned in and around the galleries and studios of
                the Art Village, with the neighborhood itself as part of the
                experience.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Artists and filmmakers together
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Edgewood artists, including sculptor Ross Power and artists
                Skip and Saskia Fuller, are shaping the village the festival
                would call home.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                A festival that starts honest
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                No dates, no lineup, and no tickets yet. This site is the
                working draft, and it will only announce what is actually
                decided.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHeading title="Ross Power and the Art Village">
          <p>
            Ross Power, a sculptor based in Vero Beach, is leading the effort
            to turn Edgewood into the Vero Beach Art Village. A November 2026
            WPTV report called him the Father of the Vero Beach Art Village.
            The festival idea grows directly out of that work.
          </p>
        </SectionHeading>
        <figure className="max-w-3xl">
          <Image
            src="/ross-power-alley.jpg"
            width={1280}
            height={720}
            loading="lazy"
            alt="Ross Power talking in one of Edgewood's alleyways, with murals painted on the walls on both sides"
            className="h-auto w-full rounded-md border border-pine/25"
          />
          <figcaption className="mt-2 text-sm leading-relaxed text-ink/70">
            Ross Power in an Edgewood alleyway, one of 11 being turned into
            mural opportunities. Still from the WPTV report on the Vero Beach
            Art Village, November 17, 2026.
          </figcaption>
        </figure>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink/80">
          His site, rosspower.com, and the village site,
          verobeachartvillage.com, are the places to learn more about the
          neighborhood today. The festival site will link to them rather than
          repeat them.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://rosspower.com"
            className="rounded-sm border-2 border-pine px-5 py-3 text-base font-semibold text-pine transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            Visit rosspower.com
          </a>
          <a
            href="https://verobeachartvillage.com"
            className="rounded-sm border-2 border-pine px-5 py-3 text-base font-semibold text-pine transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            Visit verobeachartvillage.com
          </a>
        </div>
        <div className="mt-10">
          <TbdNote>
            <p>
              Festival dates, venues, the film lineup, submission deadlines,
              and ticket information have not been decided yet. Check back, or
              see the <Link className="font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay" href="/get-involved">Get Involved</Link> page
              if you want to help shape the first edition.
            </p>
          </TbdNote>
        </div>
      </section>

      <section className="border-t border-pine/20 bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <p className="text-sm leading-relaxed text-ink/70">
            A note on names: this festival is a separate, new idea. It is not
            the Vero Beach Film Festival, and it does not use that
            festival&rsquo;s dates, sponsors, films, or branding.
          </p>
        </div>
      </section>
    </>
  );
}
