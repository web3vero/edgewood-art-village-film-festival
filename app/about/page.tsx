import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "About the Village",
  description:
    "Edgewood, established in 1916, is becoming the Vero Beach Art Village in Vero Beach, Florida. Learn about the neighborhood, Ross Power, and the artists shaping it.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Village"
        title="Edgewood, a neighborhood becoming an art village"
        intro="Edgewood was established in 1916. Today it is being rezoned as a Cultural Arts Village, a neighborhood of galleries, studios, and homes where artists live, work, and sell their work."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <section>
          <SectionHeading title="Where it is">
            <p>
              Edgewood sits between 14th and 20th avenues and 18th and 20th
              streets, just west of downtown Vero Beach, Florida.
            </p>
          </SectionHeading>
          <p className="max-w-3xl text-base leading-relaxed text-ink/80">
            The neighborhood is close enough to downtown to walk, and distinct
            enough to feel like its own place. That mix is the point: a
            festival here would be a neighborhood event, not a convention
            center rental.
          </p>
        </section>

        <section>
          <SectionHeading title="Who is building it">
            <p>
              Sculptor Ross Power is leading the effort, and a November 2026
              WPTV report called him the Father of the Vero Beach Art
              Village. Artists already working in Edgewood include painters
              Skip and Saskia Fuller, Linwood Addison Fuller IV, and Andrew
              Draminski.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">Ross Power</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Sculptor and the driving force behind the Art Village. His
                site, rosspower.com, documents his work and the village
                effort.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Skip and Saskia Fuller
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                Artists working in Edgewood, part of the artist community the
                village is built around.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Linwood Addison Fuller IV
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                An Edgewood artist contributing to the neighborhood&rsquo;s
                creative life.
              </p>
            </li>
            <li className="rounded-md border border-pine/25 bg-white px-5 py-5">
              <h3 className="text-lg font-bold text-pine">
                Andrew Draminski
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/80">
                An Edgewood artist contributing to the neighborhood&rsquo;s
                creative life.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <SectionHeading title="What is planned">
            <p>
              The plan for Edgewood is more galleries and studios, with
              historic homes becoming studios and galleries, and artists
              living, working, and selling in the same neighborhood. The 11
              alleyways are being turned into mural opportunities. Under the
              Lychee Tree is one of the real projects already underway in the
              neighborhood.
            </p>
          </SectionHeading>
          <figure className="mt-6 max-w-3xl">
            <Image
              src="/lychee-tree.jpg"
              width={1280}
              height={720}
              loading="lazy"
              alt="A dancer performs on a rug under the century-old lychee tree in Edgewood while Ross Power reads nearby"
              className="h-auto w-full rounded-md border border-pine/25"
            />
            <figcaption className="mt-2 text-sm leading-relaxed text-ink/70">
              Under the Lychee Tree, in the shade of the century-old lychee
              tree. Still from the WPTV report on the Vero Beach Art Village,
              November 17, 2026.
            </figcaption>
          </figure>
          <p className="max-w-3xl text-base leading-relaxed text-ink/80">
            A film festival fits that plan: it gives the village a reason to
            gather, gives visiting filmmakers a place with a story, and gives
            Edgewood&rsquo;s artists another audience. But the festival is
            still an idea, and it will only happen on the village&rsquo;s
            terms, at the village&rsquo;s pace.
          </p>
        </section>

        <TbdNote>
          <p>
            The festival&rsquo;s own details, dates, venues, and program, are
            not decided yet. For the village itself, the best source is{" "}
            <a
              className="font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              href="https://verobeachartvillage.com"
            >
              verobeachartvillage.com
            </a>
            . For Ross Power, see{" "}
            <Link
              className="font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              href="/contact"
            >
              Contact
            </Link>
            .
          </p>
        </TbdNote>
      </div>
    </>
  );
}
