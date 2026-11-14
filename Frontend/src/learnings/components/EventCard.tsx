import type { ReactNode } from "react";
import { CalendarDays, Clock, Video, type LucideIcon } from "lucide-react";
import { cn } from "@/learnings/lib/cn";
import { AcademyMarkWhite } from "@/learnings/components/AcademyBrand";
import { MentorStack } from "@/learnings/components/MentorPresence";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { CtaLink } from "@/learnings/lib/cta-link";
import { MENTORS } from "@/learnings/content/mentors";
import type { EventWithStatus } from "@/learnings/lib/academy-events";

/**
 * OA “Live in 1 day” corner chip — flush top-left, compact width,
 * outer corner follows the card radius, inner (bottom-right) is the soft curve.
 * Never a full-width strip.
 */
function StatusBadge({
  label,
  phase,
  highlight,
}: {
  label: string;
  phase: string;
  highlight?: boolean;
}) {
  return (
    <span
      className={cn(
        "absolute top-0 left-0 z-20 inline-flex w-fit max-w-[calc(100%-1.5rem)] items-center px-2.5 py-[7px] text-[12px] leading-none font-semibold text-white",
        "rounded-tl-[1rem] rounded-br-[0.7rem] rounded-tr-none rounded-bl-none",
        phase === "past" && highlight
          ? "bg-[#1A6B4F]"
          : phase === "past"
            ? "bg-black/50 backdrop-blur-sm"
            : "bg-[#5aadcf]",
      )}
    >
      {label}
    </span>
  );
}

function MetaRow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[13px] text-[var(--academy-muted)]">
      <Icon className="size-3.5 shrink-0 opacity-80" strokeWidth={1.75} aria-hidden />
      <span className="truncate">{children}</span>
    </p>
  );
}

function EventPoster({ event, className }: { event: EventWithStatus; className?: string }) {
  return (
    <MeshGradient variant={event.mesh} className={cn("relative overflow-hidden", className)}>
      <StatusBadge
        label={event.status.badge}
        phase={event.status.phase}
        highlight={event.highlight}
      />
      <div className="relative z-10 flex h-full flex-col gap-3 p-4 pt-11 sm:p-5 sm:pt-12">
        <AcademyMarkWhite className="size-[18px] text-white" />
        <div className="mt-auto flex max-w-[18rem] flex-col gap-1.5">
          <p className="text-[1.05rem] leading-snug font-semibold tracking-[-0.02em] text-white sm:text-[1.125rem]">
            {event.posterTitle}
          </p>
          {event.posterSub ? (
            <p className="text-[12.5px] leading-snug text-white/85">{event.posterSub}</p>
          ) : null}
        </div>
      </div>
    </MeshGradient>
  );
}

export function EventCard({
  event,
  layout = "grid",
}: {
  event: EventWithStatus;
  layout?: "grid" | "list";
}) {
  const mentors = (event.mentorIds ?? [])
    .map((id) => MENTORS[id])
    .filter(Boolean);

  const body = (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <p className="text-[13px] font-medium text-[var(--academy-cyan)]">
        {event.kind}
        <span className="font-normal text-[var(--academy-muted)]"> · {event.club}</span>
      </p>
      <h3 className="text-[15.5px] leading-snug font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
        {event.title}
      </h3>
      <div
        className={cn(
          "mt-1 flex min-w-0 gap-x-5 gap-y-1.5",
          layout === "list" ? "flex-wrap items-center" : "flex-col",
        )}
      >
        <MetaRow icon={Clock}>{event.timeLabel}</MetaRow>
        <MetaRow icon={CalendarDays}>{event.dateLabel}</MetaRow>
        <MetaRow icon={Video}>{event.location}</MetaRow>
      </div>
      {mentors.length > 0 ? <MentorStack mentors={mentors} size="sm" className="mt-2" /> : null}
    </div>
  );

  const cta = (
    <CtaLink href={event.href} className="academy-btn-primary w-fit shrink-0">
      {event.cta}
    </CtaLink>
  );

  if (layout === "list") {
    return (
      <article className="flex flex-col overflow-hidden rounded-2xl bg-[#f3f4f6] shadow-[0_6px_20px_rgba(15,17,21,0.05)] ring-1 ring-black/[0.04] sm:flex-row">
        <EventPoster event={event} className="h-40 shrink-0 sm:h-auto sm:w-60" />
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
          {body}
          {cta}
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-[#f3f4f6] shadow-[0_6px_20px_rgba(15,17,21,0.05)] ring-1 ring-black/[0.04] transition-shadow hover:shadow-[0_10px_28px_rgba(15,17,21,0.08)]">
      <EventPoster event={event} className="aspect-[16/10] w-full" />
      <div className="flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-end sm:gap-3 sm:p-5">
        {body}
        {cta}
      </div>
    </article>
  );
}
