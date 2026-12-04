import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, sponsor, or help shape the Edgewood Art Village Independent Film Festival in Vero Beach, Florida. Roles and sponsorship details are still to be announced.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Help build the first edition"
        intro="The festival is still an idea being shaped. Volunteers, sponsors, venues, and partners are all welcome, and the details of how each role works are still to be announced."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <TbdNote>
          <p>
            There is no volunteer sign-up form and no sponsorship packet yet.
            This page will carry the real roles, the real contact route, and
            the real sponsorship levels once the organizers decide them. For
            now, the honest answer is: the festival needs people, and the
            specifics are still open.
          </p>
        </TbdNote>

        <section>
          <SectionHeading title="Ways to help">
            <p>
              These are the kinds of help a neighborhood festival runs on.
              None of them has a formal role description yet.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 md:grid-cols-3">
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Volunteer</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Ushers, box office, setup, hospitality, and neighborhood
                guides. Roles and shifts are to be announced.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Sponsor</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Local businesses and supporters who want the festival to
                happen. No sponsors have been named and no levels have been
                set.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Offer a space</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Galleries, studios, and other Edgewood spaces that could
                host a screening or an event. Venue decisions are still
                open.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <SectionHeading title="For Ross and the organizers">
            <p>
              Ross and the organizers can add the festival details the site
              is waiting on, dates, venues, categories, sponsors, and the
              rest, through the info form below. This is the organizer info
              form, not a filmmaker submission form.
            </p>
          </SectionHeading>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSczHte5YjH8oHR9fqwozAmtVZ5MjurxMX0NqXf_xpFWpbeRFA/viewform"
            className="inline-block rounded-sm bg-clay px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-clay-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            Add festival info for the website
          </a>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/70">
            The form has 64 items in 10 sections and covers the festival
            details this site currently lists as to be announced.
          </p>
        </section>

        <section>
          <SectionHeading title="What to do now">
            <p>
              The village already has places to reach. Until the festival has
              its own contact route, start with the village and with Ross
              Power.
            </p>
          </SectionHeading>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://verobeachartvillage.com"
              className="rounded-sm border-2 border-pine px-5 py-3 text-base font-semibold text-pine transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
            >
              Visit verobeachartvillage.com
            </a>
            <a
              href="https://rosspower.com"
              className="rounded-sm border-2 border-pine px-5 py-3 text-base font-semibold text-pine transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
            >
              Visit rosspower.com
            </a>
            <Link
              href="/contact"
              className="rounded-sm bg-clay px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-clay-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
            >
              Contact
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
