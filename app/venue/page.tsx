import type { Metadata } from "next";
import { PageHero, SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Venue & Visit",
  description:
    "The Edgewood Art Village Independent Film Festival will take place in the Edgewood neighborhood of Vero Beach, Florida, between 14th and 20th avenues and 18th and 20th streets. Venues are still to be announced.",
};

export default function VenuePage() {
  return (
    <>
      <PageHero
        eyebrow="Venue & Visit"
        title="The festival happens in Edgewood"
        intro="The Edgewood Art Village sits between 14th and 20th avenues and 18th and 20th streets, west of downtown Vero Beach, Florida. The festival’s venues inside the village have not been chosen yet."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <TbdNote>
          <p>
            No venue has been confirmed and no street address has been
            published for the festival. Do not travel to a screening location
            until this page names one.
          </p>
        </TbdNote>

        <section>
          <SectionHeading title="The area">
            <p>
              Edgewood is a walkable neighborhood. Galleries and studios are
              planned and opening across it, and its 11 alleyways are being
              turned into mural opportunities. A festival here would use the
              neighborhood as its venue, not a single building.
            </p>
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Getting there</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Edgewood is just west of downtown Vero Beach. Parking,
                transit, and accessibility details will be published once
                venues are chosen.
              </p>
            </div>
            <div className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">While you are here</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                The village itself is the attraction: galleries, studios,
                murals in the alleyways, and projects like Under the Lychee
                Tree. More on the neighborhood at verobeachartvillage.com.
              </p>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title="Map area">
            <p>
              The map below is a simple outline of the Edgewood area, not a
              venue map. It shows the neighborhood bounds the festival is
              planned around.
            </p>
          </SectionHeading>
          <div className="overflow-hidden rounded-md border border-pine/25 bg-white">
            <svg
              viewBox="0 0 640 420"
              role="img"
              aria-label="Simple map outline of the Edgewood neighborhood, bounded by 14th and 20th avenues and 18th and 20th streets, west of downtown Vero Beach"
              className="h-auto w-full"
            >
              <rect width="640" height="420" fill="#f3ecdd" />
              <rect x="90" y="70" width="460" height="280" fill="#ffffff" stroke="#1f3d2b" strokeWidth="3" />
              <line x1="205" y1="70" x2="205" y2="350" stroke="#5f7a63" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="320" y1="70" x2="320" y2="350" stroke="#5f7a63" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="435" y1="70" x2="435" y2="350" stroke="#5f7a63" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="90" y1="163" x2="550" y2="163" stroke="#5f7a63" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="90" y1="257" x2="550" y2="257" stroke="#5f7a63" strokeWidth="1.5" strokeDasharray="6 4" />
              <text x="320" y="40" textAnchor="middle" fontFamily="Georgia, serif" fontSize="20" fontWeight="bold" fill="#1f3d2b">
                Edgewood
              </text>
              <text x="320" y="200" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" fill="#1f3d2b">
                Vero Beach Art Village
              </text>
              <text x="320" y="228" textAnchor="middle" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="14" fill="#22271f">
                14th to 20th Avenues, 18th to 20th Streets
              </text>
              <text x="320" y="382" textAnchor="middle" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="14" fill="#22271f">
                West of downtown Vero Beach, Florida
              </text>
              <text x="90" y="60" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13" fill="#93391c">
                14th Ave
              </text>
              <text x="500" y="60" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13" fill="#93391c">
                20th Ave
              </text>
            </svg>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            Not to scale, and not a venue map. Venue locations will be added
            only after they are confirmed.
          </p>
        </section>
      </div>
    </>
  );
}
