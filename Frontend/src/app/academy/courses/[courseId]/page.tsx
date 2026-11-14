import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { AcademyPage, AcademyPanel, Eyebrow } from "@/learnings/components/AcademyPanel";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { InternshipSections } from "@/learnings/components/InternshipSections";
import {
  MentorChip,
  MentorGallery,
  MentorStack,
} from "@/learnings/components/MentorPresence";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { meshFor } from "@/learnings/lib/mesh";
import { CtaLink } from "@/learnings/lib/cta-link";
import { Badge } from "@/learnings/ui/badge";
import { Button } from "@/learnings/ui/button";
import { MENTORS } from "@/learnings/content/mentors";
import { COURSES, getCourseDetail, getCourseIds } from "@/learnings/content/courses";
import { isResearchFellowship } from "@/lib/fellowship";

type Props = { params: Promise<{ courseId: string }> };

export function generateStaticParams() {
  return getCourseIds().map((courseId) => ({ courseId }));
}

export async function generateMetadata({ params }: Props) {
  const { courseId } = await params;
  const course = getCourseDetail(courseId);
  if (!course) return { title: "Course" };
  return {
    title: `${course.name} · Seedqura Learnings`,
    description: course.description,
  };
}

function FactBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[var(--academy-ink)]">
        {label}
      </h3>
      <p className="text-[13.5px] leading-relaxed text-[var(--academy-muted)]">{value}</p>
    </div>
  );
}

export default async function CourseDetailPage({ params }: Props) {
  const { courseId } = await params;
  const course = getCourseDetail(courseId);
  if (!course) notFound();

  const related = COURSES.filter((item) => item.id !== course.id).slice(0, 3);
  const mesh = meshFor(course.id);
  const mentors = (course.mentorIds ?? [])
    .map((id) => MENTORS[id])
    .filter(Boolean);

  return (
    <AcademyPage>
      <MeshGradient variant={mesh} animate className="relative overflow-hidden rounded-2xl">
        {/* Soft veil so white type stays readable on light mesh zones */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/35 via-black/12 to-transparent"
        />
        <div className="relative z-10 flex flex-col gap-4 px-5 py-10 sm:px-10 sm:py-12 md:py-14">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-md border-0 bg-white/20 px-2 py-1 text-[11.5px] font-semibold text-white backdrop-blur-sm">
              {course.category}
            </Badge>
            <Badge className="rounded-md border-0 bg-black/25 px-2 py-1 text-[11.5px] font-semibold text-white backdrop-blur-sm">
              {course.status}
            </Badge>
          </div>

          <h1 className="max-w-3xl text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.18)]">
            {course.name}
          </h1>
          <p className="max-w-2xl text-[clamp(0.98rem,1.7vw,1.25rem)] font-medium text-white/95">
            {course.heroHeadline}
          </p>
          <p className="max-w-2xl text-[14px] leading-relaxed text-white/85 sm:text-[14.5px]">
            {course.heroSubline}
          </p>

          {mentors.length > 0 ? (
            <MentorStack mentors={mentors} tone="dark" size="sm" className="mt-0.5" />
          ) : null}

          <div className="mt-1 flex flex-wrap items-center gap-3" id="enroll">
            <Button
              asChild
              className="h-10 rounded-full bg-white px-5 text-[14px] font-medium text-[var(--academy-ink)] hover:bg-white/90"
            >
              <CtaLink href={course.enrollHref}>
                {isResearchFellowship(course.id)
                  ? "Register"
                  : course.status.startsWith("Held")
                    ? "View highlights"
                    : "Register"}
              </CtaLink>
            </Button>
          </div>
        </div>
      </MeshGradient>

      <AcademyPanel className="py-8 md:py-10">
        <div className="academy-container flex flex-col gap-10">
          <Button
            asChild
            variant="ghost"
            className="-ml-2 h-8 w-fit rounded-lg px-2 text-[13px] font-medium text-[var(--academy-muted)] hover:bg-black/[0.04] hover:text-[var(--academy-ink)]"
          >
            <Link href="/academy/courses">
              <ArrowLeft className="size-3.5" strokeWidth={1.75} />
              All courses
            </Link>
          </Button>

          {mentors.length > 0 ? <MentorGallery mentors={mentors} /> : null}

          <div className="flex flex-col gap-3.5">
            <Eyebrow>
              {isResearchFellowship(course.id) ? "About the internship" : "About this course"}
            </Eyebrow>
            <h2 className="max-w-3xl text-[clamp(1.45rem,2.6vw,2rem)] leading-[1.14] font-semibold tracking-[-0.035em] text-[var(--academy-ink)]">
              {course.ctaHeadline}
            </h2>
            {course.premiumBlurb ? (
              <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--academy-ink-2)]">
                {course.premiumBlurb}
              </p>
            ) : (
              <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--academy-ink-2)]">
                {course.description}
              </p>
            )}
            {course.uspChips.length > 0 ? (
              <div className="mt-1 flex flex-wrap gap-2">
                {course.uspChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md bg-[var(--academy-cyan-soft)] px-2.5 py-1 text-[12px] font-medium text-[var(--academy-cyan-ink)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {isResearchFellowship(course.id) ? <InternshipSections /> : null}

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <h2 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
                What you learn
              </h2>
              <ul className="flex flex-col gap-2.5">
                {course.learnings.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-[14px] leading-relaxed text-[var(--academy-ink-2)]"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[var(--academy-cyan)]"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
                Deliverables · {course.projectStory}
              </h2>
              <div className="flex flex-col gap-2.5">
                {course.deliverables.map((item) => {
                  const mentor = item.mentorId ? MENTORS[item.mentorId] : undefined;
                  return (
                    <div key={item.title} className="academy-card p-3.5">
                      <Eyebrow>{item.label}</Eyebrow>
                      <p className="mt-1 text-[14px] font-semibold tracking-[-0.015em] text-[var(--academy-ink)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--academy-muted)]">
                        {item.description}
                      </p>
                      {mentor ? <MentorChip mentor={mentor} /> : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="h-px bg-[var(--academy-line)]" />

          <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
            <FactBlock label="Format" value={`${course.format} · ${course.duration}`} />
            <FactBlock label="Tools" value={course.tools} />
            <FactBlock label="Audience" value={course.audience} />
            <FactBlock label="Prerequisites" value={course.prerequisites} />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-[var(--academy-page-2)] p-4">
              <h3 className="text-[13px] font-semibold text-[var(--academy-ink)]">Trust</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--academy-muted)]">
                {course.trustLine}
              </p>
            </div>
            {course.honestyLines?.length ? (
              <div className="rounded-xl bg-[var(--academy-page-2)] p-4">
                <h3 className="text-[13px] font-semibold text-[var(--academy-ink)]">
                  Honest notes
                </h3>
                <ul className="mt-1.5 flex flex-col gap-1.5">
                  {course.honestyLines.map((line) => (
                    <li key={line} className="text-[13px] leading-relaxed text-[var(--academy-muted)]">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {course.ecosystemLine ? (
            <p className="text-[13.5px] text-[var(--academy-muted)]">{course.ecosystemLine}</p>
          ) : null}

          {related.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h2 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
                Also in the catalog
              </h2>
              <div className="academy-grid-cards">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={item.ctaHref}
                    className="academy-card group flex flex-col overflow-hidden"
                  >
                    <MeshGradient variant={meshFor(item.id)} className="aspect-16/9 w-full" />
                    <div className="flex flex-col gap-1 p-3.5">
                      <p className="text-[12.5px] font-medium text-[var(--academy-cyan)]">
                        {item.category}
                      </p>
                      <p className="text-[14px] font-semibold tracking-[-0.015em] text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
                        {item.name}
                      </p>
                      <p className="text-[12.5px] text-[var(--academy-muted)]">
                        {item.duration}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </AcademyPanel>

      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
