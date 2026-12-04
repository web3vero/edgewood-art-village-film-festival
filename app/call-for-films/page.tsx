import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, TbdNote } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Call for Films",
  description:
    "The Edgewood Art Village Independent Film Festival is not yet accepting submissions. Categories, deadlines, and the submission route are still to be announced.",
};

const CATEGORIES = [
  {
    name: "Narrative feature",
    status: "Category to be confirmed",
  },
  {
    name: "Documentary feature",
    status: "Category to be confirmed",
  },
  {
    name: "Short film",
    status: "Category to be confirmed",
  },
  {
    name: "Florida made",
    status: "Category to be confirmed",
  },
  {
    name: "Student film",
    status: "Category to be confirmed",
  },
  {
    name: "Experimental and animation",
    status: "Category to be confirmed",
  },
];

export default function CallForFilmsPage() {
  return (
    <>
      <PageHero
        eyebrow="Call for Films"
        title="Submissions are not open yet"
        intro="The festival is still being planned. When submissions open, this page will carry the real categories, the real deadlines, and the real way to submit. Until then, everything here is a placeholder for decisions still to be made."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <TbdNote>
          <p>
            No submissions are being accepted right now. There is no
            submission platform, no entry fee, and no deadline yet, because
            none of those have been decided. Do not send films or fees
            anywhere until this page says otherwise.
          </p>
        </TbdNote>

        <section>
          <SectionHeading title="Categories under discussion">
            <p>
              These are the kinds of work the festival is considering, not a
              final list. Each one still needs a decision from the organizers
              before it means anything.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <li
                key={category.name}
                className="rounded-md border border-pine/25 bg-white px-5 py-5"
              >
                <h3 className="text-lg font-bold text-pine">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-clay-deep">
                  {category.status}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title="What filmmakers should know now">
            <p>
              Three things are settled, and everything else is still open.
            </p>
          </SectionHeading>
          <ol className="max-w-3xl list-decimal space-y-3 pl-6 text-base leading-relaxed text-ink/85">
            <li>
              The festival, if it happens, will take place in the Edgewood Art
              Village in Vero Beach, Florida, a real neighborhood with real
              galleries and studios.
            </li>
            <li>
              It is a new, independent festival, separate from the Vero Beach
              Film Festival.
            </li>
            <li>
              No film has been selected, no judge has been named, and no
              screening has been scheduled. Anyone claiming otherwise is not
              speaking for this festival.
            </li>
          </ol>
        </section>

        <section>
          <SectionHeading title="Interested filmmakers">
            <p>
              There is no interest form and no mailing list yet. This page is
              the placeholder: when the organizers decide how filmmakers can
              register interest, the instructions will appear here.
            </p>
          </SectionHeading>
          <p className="max-w-3xl text-base leading-relaxed text-ink/80">
            If you want to help shape the festival rather than just submit to
            it, see the{" "}
            <Link
              className="font-semibold text-clay-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-clay"
              href="/get-involved"
            >
              Get Involved
            </Link>{" "}
            page.
          </p>
        </section>
      </div>
    </>
  );
}
