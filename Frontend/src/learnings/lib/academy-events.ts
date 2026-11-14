import type { AcademyEvent } from "@/learnings/content/academy-page";

export type EventPhase = "upcoming" | "now" | "past";

export type EventStatus = {
  phase: EventPhase;
  /** Badge copy burned onto the gradient poster, e.g. "Live in 3 days". */
  badge: string;
};

export type EventWithStatus = AcademyEvent & { status: EventStatus };

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/**
 * Derives the relative badge from the event's own ISO dates so the UI never
 * carries a hardcoded "Live in 3 days" that silently goes stale.
 */
export function getEventStatus(event: AcademyEvent, now: Date = new Date()): EventStatus {
  const start = new Date(event.start).getTime();
  const end = event.end ? new Date(event.end).getTime() : start + 2 * HOUR;
  const t = now.getTime();

  if (t >= start && t <= end) return { phase: "now", badge: "Live now" };
  if (t > end) {
    return {
      phase: "past",
      badge: event.pastBadge ?? "Completed",
    };
  }

  const multiDay = end - start > DAY;
  const prefix = multiDay ? "Starting in" : "Live in";
  const days = Math.ceil((start - t) / DAY);

  if (days <= 0) return { phase: "upcoming", badge: multiDay ? "Starts today" : "Live today" };
  if (days === 1) return { phase: "upcoming", badge: multiDay ? "Starts tomorrow" : "Live tomorrow" };
  return { phase: "upcoming", badge: `${prefix} ${days} days` };
}

/** Status is resolved on the server so client filters never cause hydration drift. */
export function withStatus(events: AcademyEvent[], now: Date = new Date()): EventWithStatus[] {
  return events
    .map((event) => ({ ...event, status: getEventStatus(event, now) }))
    .sort((a, b) => {
      const order: Record<EventPhase, number> = { now: 0, upcoming: 1, past: 2 };
      const byPhase = order[a.status.phase] - order[b.status.phase];
      if (byPhase !== 0) return byPhase;

      // Highlighted past moments float above ordinary past cards.
      if (a.status.phase === "past" && b.status.phase === "past") {
        const byHighlight = Number(Boolean(b.highlight)) - Number(Boolean(a.highlight));
        if (byHighlight !== 0) return byHighlight;
        return new Date(b.start).getTime() - new Date(a.start).getTime();
      }

      return new Date(a.start).getTime() - new Date(b.start).getTime();
    });
}

/** Past brand moments pinned for home / Events “Just wrapped”. */
export function highlightedPast(events: EventWithStatus[]): EventWithStatus[] {
  return events.filter((event) => event.status.phase === "past" && event.highlight);
}
