import { EventCard } from "@/learnings/components/EventCard";
import { SeeAllLink } from "@/learnings/components/AcademyPanel";
import { academyPage } from "@/learnings/content/academy-page";
import { highlightedPast, withStatus } from "@/learnings/lib/academy-events";

/**
 * Home — brand moments that already happened (e.g. AI Care Clinic Oct 3–4)
 * sit above “Upcoming”, so proof comes before calendar.
 */
export function JustWrappedStrip() {
  const { highlightTitle, highlightCta, highlightCtaHref } = academyPage.home.events;
  const events = highlightedPast(withStatus(academyPage.events.items));

  if (events.length === 0) return null;

  return (
    <section className="academy-panel px-4 py-8 sm:px-8 md:py-12">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h2 className="min-w-0 text-[clamp(1.35rem,2.4vw,1.85rem)] font-semibold tracking-[-0.03em] text-[var(--academy-ink)]">
          {highlightTitle}
        </h2>
        <SeeAllLink href={highlightCtaHref} label={highlightCta} className="shrink-0" />
      </div>
      <div className="mt-6 academy-grid-cards">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}

/** Home: next open events (past filtered out). */
export function UpcomingEventsStrip({ limit = 3 }: { limit?: number }) {
  const { title, cta, ctaHref } = academyPage.home.events;
  const events = withStatus(academyPage.events.items)
    .filter((event) => event.status.phase !== "past")
    .slice(0, limit);

  if (events.length === 0) return null;

  return (
    <section className="academy-panel px-4 py-8 sm:px-8 md:py-12">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h2 className="min-w-0 text-[clamp(1.35rem,2.4vw,1.85rem)] font-semibold tracking-[-0.03em] text-[var(--academy-ink)]">
          {title}
        </h2>
        <SeeAllLink href={ctaHref} label={cta} className="shrink-0" />
      </div>
      <div className="mt-6 academy-grid-cards">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
