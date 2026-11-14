import { Eyebrow } from "@/learnings/components/AcademyPanel";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/learnings/ui/accordion";
import { academyPage, type MeshVariant } from "@/learnings/content/academy-page";
import { getCourseDetail } from "@/learnings/content/courses";
import { CtaLink } from "@/learnings/lib/cta-link";

type TrackCourse = { id: string; eyebrow: string; mesh: MeshVariant };

function CourseCard({ entry }: { entry: TrackCourse }) {
  const course = getCourseDetail(entry.id);
  if (!course) return null;

  const { cardCta, outlineLabel } = academyPage.courses;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[var(--academy-line)] bg-white transition-shadow hover:shadow-[var(--academy-shadow)]">
      <MeshGradient variant={entry.mesh} className="aspect-16/9 w-full" />

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <Eyebrow className="tracking-[0.04em] normal-case">{entry.eyebrow}</Eyebrow>
        <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
          {course.name}
        </h3>
        <p className="text-[13.5px] leading-relaxed text-[var(--academy-muted)]">
          {course.description}
        </p>

        <Accordion type="single" collapsible className="mt-auto border-t border-[var(--academy-line)] pt-1">
          <AccordionItem value="outline" className="border-b-0">
            <AccordionTrigger className="py-2.5 text-[13.5px] font-medium text-[var(--academy-ink)] hover:no-underline">
              {outlineLabel}
            </AccordionTrigger>
            <AccordionContent className="pb-3">
              <ol className="flex flex-col gap-2">
                {course.deliverables.map((item) => (
                  <li key={item.title} className="flex gap-2.5">
                    <span className="mt-px text-[11px] font-semibold tracking-[0.08em] text-[var(--academy-cyan)] uppercase">
                      {item.label}
                    </span>
                    <span className="min-w-0 text-[13px] leading-snug text-[var(--academy-muted)]">
                      <span className="font-medium text-[var(--academy-ink)]">{item.title}</span>
                      {". "}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[12.5px] text-[var(--academy-muted)]">
                {course.format} · {course.duration}
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <CtaLink href={course.enrollHref} className="academy-btn-primary mt-1 w-fit">
          {course.id === "research-fellowship" ? "Register" : cardCta}
        </CtaLink>
      </div>
    </article>
  );
}

export function CourseTrack({
  eyebrow,
  title,
  lede,
  courses,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  courses: TrackCourse[];
}) {
  return (
    <section className="academy-panel px-5 py-9 sm:px-8 md:py-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2.5 text-[clamp(1.5rem,2.8vw,2.1rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-[var(--academy-ink)]">
        {title}
      </h2>
      <p className="mt-2.5 max-w-3xl text-[14.5px] leading-relaxed text-[var(--academy-muted)]">
        {lede}
      </p>

      <div className="mt-7 academy-grid-cards">
        {courses.map((entry) => (
          <CourseCard key={`${entry.id}-${entry.eyebrow}`} entry={entry} />
        ))}
      </div>
    </section>
  );
}
