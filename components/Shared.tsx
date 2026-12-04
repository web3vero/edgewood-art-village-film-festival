import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-pine/20 bg-parchment">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-bold tracking-[0.2em] text-clay-deep uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-bold text-pine sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">
          {intro}
        </p>
      </div>
    </section>
  );
}

export function TbdNote({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-md border-2 border-dashed border-ochre bg-parchment px-5 py-4">
      <p className="text-sm font-bold tracking-wider text-clay-deep uppercase">
        To be announced
      </p>
      <div className="mt-1 text-base leading-relaxed text-ink/85">
        {children}
      </div>
    </aside>
  );
}

export function SectionHeading({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-pine sm:text-3xl">{title}</h2>
      {children ? (
        <div className="mt-2 max-w-3xl text-base leading-relaxed text-ink/80">
          {children}
        </div>
      ) : null}
    </div>
  );
}
