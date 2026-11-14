import Link from "next/link";
import { internship } from "@/learnings/content/internship";
import { Eyebrow } from "@/learnings/components/AcademyPanel";

/** Internship body: research areas, offer, how to apply, Register → form. */
export function InternshipSections() {
  const { tracks, whoCanApply, offer, howToApply, applyHref, ctaLabel, highlights } =
    internship;

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3.5">
        <Eyebrow>What you can work on</Eyebrow>
        <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em] text-[var(--academy-ink)]">
          Research areas that look good on a portfolio
        </h2>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--academy-muted)]">
          Apply once. After selection we place you on a focused problem in one of these
          areas, with mentors who ship for real.
        </p>
        <div className="mt-1 grid gap-3 sm:grid-cols-3">
          {tracks.map((track) => (
            <article
              key={track.id}
              className="rounded-2xl bg-[var(--academy-page-2)] p-4 ring-1 ring-black/[0.04]"
            >
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[var(--academy-cyan)] uppercase">
                {track.name}
              </p>
              <h3 className="mt-1.5 text-[15px] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
                {track.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--academy-muted)]">
                {track.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <Eyebrow>Who can apply</Eyebrow>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--academy-ink-2)]">
            {whoCanApply}
          </p>
          <ul className="mt-3 flex flex-col gap-1.5">
            {highlights.map((line) => (
              <li
                key={line}
                className="text-[13.5px] leading-relaxed text-[var(--academy-muted)]"
              >
                · {line}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Eyebrow>What you walk away with</Eyebrow>
          <ul className="mt-3 flex flex-col gap-3">
            {offer.map((item) => (
              <li key={item.title}>
                <p className="text-[14px] font-semibold text-[var(--academy-ink)]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[13.5px] leading-relaxed text-[var(--academy-muted)]">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-3.5">
        <Eyebrow>How to apply</Eyebrow>
        <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em] text-[var(--academy-ink)]">
          Register, get selected, start building
        </h2>
        <ol className="mt-1 grid gap-3 sm:grid-cols-3">
          {howToApply.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl bg-[var(--academy-page-2)] p-4 ring-1 ring-black/[0.04]"
            >
              <p className="text-[11.5px] font-semibold tracking-[0.08em] text-[var(--academy-cyan)]">
                {item.step}
              </p>
              <p className="mt-1.5 text-[14px] font-semibold text-[var(--academy-ink)]">
                {item.title}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--academy-muted)]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-2">
          <Link
            href={applyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="academy-btn-primary h-10 px-5 text-[14px]"
          >
            {ctaLabel}. Open application form
          </Link>
          <p className="mt-2 text-[12.5px] text-[var(--academy-muted)]">
            Opens Google Form in a new tab. We email you after review.
          </p>
        </div>
      </section>
    </div>
  );
}
