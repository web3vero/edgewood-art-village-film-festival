import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "The Edgewood Art Village Independent Film Festival schedule is still to be announced. No dates, screenings, or events have been set yet.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule"
        title="Dates to be announced"
        intro="The festival has no dates yet. No opening night, no screening blocks, and no closing event have been scheduled, because the first edition is still being planned."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <TbdNote>
          <p>
            When dates are set, this page will list them: the festival dates,
            the screening schedule, and any talks, workshops, or neighborhood
            events around the films. Until then, treat any date you see
            elsewhere as unconfirmed.
          </p>
        </TbdNote>

        <section>
          <SectionHeading title="What the schedule will cover">
            <p>
              The shape of the first edition is still open, but the planning
              questions are straightforward.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 md:grid-cols-3">
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Screenings</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Which films screen, where, and when. Venues have not been
                chosen yet.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Filmmaker events
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Talks, Q&amp;As, and workshops with filmmakers and Edgewood
                artists. None are planned yet.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Neighborhood events
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Gallery walks, mural viewings, and gatherings in the village.
                None are scheduled yet.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <SectionHeading title="What is not this festival">
            <p>
              The Vero Beach Film Festival is a separate, established event.
              Its dates and program belong to it, and this site does not
              repeat them. Do not plan travel around any date unless this
              page, the Edgewood festival&rsquo;s own page, states it.
            </p>
          </SectionHeading>
          <p className="max-w-3xl text-base leading-relaxed text-ink/80">
            When the Edgewood festival sets its dates, they will be published
            here first, and on the village site,{" "}
            <a
              className="font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              href="https://verobeachartvillage.com"
            >
              verobeachartvillage.com
            </a>
            . If you want to help make those dates happen, see{" "}
            <Link
              className="font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              href="/get-involved"
            >
              Get Involved
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
