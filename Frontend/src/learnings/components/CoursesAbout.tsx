import { Play } from "lucide-react";
import { Eyebrow } from "@/learnings/components/AcademyPanel";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { academyPage } from "@/learnings/content/academy-page";

/** Courses page: two-column "about the courses" sheet with a media placeholder. */
export function CoursesAbout() {
  const { about } = academyPage.courses;

  return (
    <section className="academy-panel px-5 py-9 sm:px-8 md:py-12">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-3.5">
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

        <MeshGradient
          variant={about.mediaMesh}
          className="relative aspect-16/10 w-full overflow-hidden rounded-xl"
        >
          <div className="flex h-full items-center justify-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-white/95 shadow-[0_4px_18px_rgba(16,24,40,0.18)]">
              <Play className="size-5 translate-x-px fill-[var(--academy-ink)] text-[var(--academy-ink)]" />
            </span>
          </div>
          <p className="absolute bottom-3 left-4 text-[12px] font-medium text-white/90">
            {about.mediaLabel}
          </p>
        </MeshGradient>
      </div>
    </section>
  );
}
