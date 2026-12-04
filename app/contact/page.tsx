import type { Metadata } from "next";
import { PageHero, SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Edgewood Art Village Independent Film Festival through rosspower.com and verobeachartvillage.com. The festival has no email address of its own yet.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach the festival through the village"
        intro="The festival has no email address, phone number, or mailing address of its own yet. The right way to reach the people behind it is through Ross Power and the Vero Beach Art Village."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <TbdNote>
          <p>
            A festival contact address will be published here once one
            exists. Until then, do not trust any festival email address you
            see anywhere else.
          </p>
        </TbdNote>

        <section>
          <SectionHeading title="Contact routes that exist today">
            <p>
              Both of these sites are live, and both belong to the people
              building the Art Village.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Ross Power</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Sculptor leading the Vero Beach Art Village effort, and the
                person behind the festival idea.
              </p>
              <a
                href="https://rosspower.com"
                className="mt-3 inline-block rounded-sm font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              >
                rosspower.com
              </a>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Vero Beach Art Village
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                The village site, with news about Edgewood, its artists, and
                its projects.
              </p>
              <a
                href="https://verobeachartvillage.com"
                className="mt-3 inline-block rounded-sm font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              >
                verobeachartvillage.com
              </a>
            </li>
          </ul>
        </section>

        <section>
          <SectionHeading title="For Ross and the organizers">
            <p>
              Ross and the organizers can add the festival details the site
              is waiting on through the info form below. This is the
              organizer info form for the website, not a filmmaker submission
              form. Filmmakers should not use it to submit films.
            </p>
          </SectionHeading>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSczHte5YjH8oHR9fqwozAmtVZ5MjurxMX0NqXf_xpFWpbeRFA/viewform"
            className="inline-block rounded-sm bg-clay px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-clay-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            Add festival info for the website
          </a>
        </section>

        <section>
          <SectionHeading title="What not to send yet">
            <p>
              The festival is not accepting films, fees, sponsorship payments,
              or ticket orders. If anyone asks you to send any of those to a
              festival address, check here first. This page is the record of
              what is real.
            </p>
          </SectionHeading>
        </section>
      </div>
    </>
  );
}
