import { Eyebrow } from "@/learnings/components/AcademyPanel";
import { academyPage } from "@/learnings/content/academy-page";

/** Courses page: about copy only (no media placeholder). */
export function CoursesAbout() {
  const { about } = academyPage.courses;

  return (
    <section className="academy-panel px-5 py-9 sm:px-8 md:py-12">
      <div className="flex max-w-3xl flex-col gap-3.5">
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-[var(--academy-ink)]">
          {about.title}
        </h2>
        {about.body.map((paragraph) => (
          <p
            key={paragraph}
            className="max-w-prose text-[14.5px] leading-relaxed text-[var(--academy-muted)]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
