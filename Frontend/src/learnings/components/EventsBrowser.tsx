"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/learnings/lib/cn";
import { EventCard } from "@/learnings/components/EventCard";
import { Button } from "@/learnings/ui/button";
import { academyPage } from "@/learnings/content/academy-page";
import type { EventWithStatus } from "@/learnings/lib/academy-events";

type ViewMode = "grid" | "list";

/**
 * Events toolbar + results. Statuses are resolved server-side and passed in,
 * so filtering here is pure and never drifts from the SSR markup.
 *
 * Highlighted past moments (“Just wrapped”) stay pinned above the grid when
 * viewing All or Past — brand proof before the calendar list.
 */
export function EventsBrowser({ events }: { events: EventWithStatus[] }) {
  const { filters, clubFilterLabel, highlightTitle } = academyPage.events;
  const [phase, setPhase] = useState("all");
  const [club, setClub] = useState("all");
  const [view, setView] = useState<ViewMode>("grid");

  const clubs = useMemo(
    () => Array.from(new Set(events.map((event) => event.club))).sort(),
    [events],
  );

  const highlights = useMemo(
    () =>
      events.filter(
        (event) =>
          event.highlight &&
          event.status.phase === "past" &&
          (phase === "all" || phase === "past") &&
          (club === "all" || event.club === club),
      ),
    [events, phase, club],
  );

  const highlightIds = useMemo(() => new Set(highlights.map((event) => event.id)), [highlights]);

  const visible = events.filter(
    (event) =>
      (phase === "all" || event.status.phase === phase) &&
      (club === "all" || event.club === club) &&
      // Avoid duplicating pinned highlights in the main grid when All/Past.
      !(highlightIds.has(event.id) && (phase === "all" || phase === "past")),
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Event phase">
          {filters.map((filter) => {
            const active = phase === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPhase(filter.value)}
                className={cn(
                  "h-8 rounded-lg border px-3.5 text-[13px] font-semibold transition-colors",
                  active
                    ? "academy-btn-primary border-[var(--academy-cyan)]"
                    : "border-[var(--academy-line)] bg-white text-[var(--academy-ink-2)] hover:bg-black/[0.03]",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="academy-event-club">
            Filter by community
          </label>
          <select
            id="academy-event-club"
            value={club}
            onChange={(event) => setClub(event.target.value)}
            className="h-8 rounded-lg border border-[var(--academy-line)] bg-white px-2.5 text-[13px] font-medium text-[var(--academy-ink-2)] outline-none focus-visible:border-[var(--academy-cyan)]"
          >
            <option value="all">{clubFilterLabel}</option>
            {clubs.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-lg border border-[var(--academy-line)] bg-white p-0.5">
            {(
              [
                { mode: "list", Icon: List, label: "List view" },
                { mode: "grid", Icon: LayoutGrid, label: "Grid view" },
              ] as const
            ).map(({ mode, Icon, label }) => (
              <Button
                key={mode}
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={label}
                aria-pressed={view === mode}
                onClick={() => setView(mode)}
                className={cn(
                  "size-7 rounded-md text-[var(--academy-muted)] hover:bg-black/[0.05]",
                  view === mode && "bg-[var(--academy-cyan-soft)] text-[var(--academy-cyan)]",
                )}
              >
                <Icon className="size-3.5" strokeWidth={1.75} />
              </Button>
            ))}
          </div>
        </div>
      </div>

      {highlights.length > 0 ? (
        <div className="flex flex-col gap-4">
          <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
            {highlightTitle}
          </h3>
          <div
            className={cn(
              view === "grid" ? "academy-grid-cards" : "flex flex-col gap-4",
            )}
          >
            {highlights.map((event) => (
              <EventCard key={event.id} event={event} layout={view} />
            ))}
          </div>
        </div>
      ) : null}

      {visible.length === 0 && highlights.length === 0 ? (
        <p className="rounded-xl bg-[var(--academy-page-2)] px-5 py-10 text-center text-[14px] text-[var(--academy-muted)]">
          No events in this view yet. Try another filter.
        </p>
      ) : visible.length > 0 ? (
        <div className="flex flex-col gap-4">
          {highlights.length > 0 ? (
            <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
              {phase === "past" ? "Earlier" : "Calendar"}
            </h3>
          ) : null}
          <div
            className={cn(
              view === "grid" ? "academy-grid-cards" : "flex flex-col gap-4",
            )}
          >
            {visible.map((event) => (
              <EventCard key={event.id} event={event} layout={view} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
