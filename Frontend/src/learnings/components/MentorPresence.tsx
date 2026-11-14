import Image from "next/image";
import { cn } from "@/learnings/lib/cn";
import type { Mentor } from "@/learnings/content/mentors";

/**
 * Fixed-size portrait frame.
 * globals.css sets `img { width:100%; height:100% }`, so avatars MUST sit
 * inside an explicitly sized box — otherwise they blow up the layout.
 */
function Portrait({
  mentor,
  size,
  shape = "circle",
  ring,
  className,
}: {
  mentor: Mentor;
  size: number;
  shape?: "circle" | "rounded";
  ring?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden bg-[var(--academy-page-2,#eee)]",
        shape === "circle" ? "rounded-full" : "rounded-[0.7rem]",
        ring,
        className,
      )}
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
        maxWidth: size,
        maxHeight: size,
      }}
    >
      <Image
        src={mentor.image}
        alt={mentor.name}
        width={size}
        height={size}
        sizes={`${size}px`}
        className="!size-full object-cover"
        style={{ width: size, height: size, maxWidth: size, maxHeight: size }}
        unoptimized
      />
    </span>
  );
}

/** Overlapping portraits — quiet credit line for heroes and event cards. */
export function MentorStack({
  mentors,
  tone = "light",
  size = "md",
  className,
}: {
  mentors: readonly Mentor[];
  tone?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}) {
  const px = size === "sm" ? 26 : 32;
  const names = mentors.map((m) => m.shortName).join(" · ");
  const orgs = [...new Set(mentors.map((m) => m.org))].join(" · ");

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-2.5",
        tone === "dark" &&
          "w-fit max-w-full rounded-full bg-black/30 py-1 pr-3.5 pl-1.5 backdrop-blur-md ring-1 ring-white/15",
        className,
      )}
    >
      <div className="flex shrink-0 -space-x-2.5">
        {mentors.map((mentor) => (
          <Portrait
            key={mentor.id}
            mentor={mentor}
            size={px}
            ring={
              tone === "dark"
                ? "ring-[1.5px] ring-white/95"
                : "ring-[1.5px] ring-white shadow-[0_1px_2px_rgba(15,17,21,0.08)]"
            }
          />
        ))}
      </div>
      <div className="min-w-0 flex-1 leading-snug">
        <p
          className={cn(
            "truncate text-[12.5px] font-medium tracking-[-0.01em]",
            tone === "dark" ? "text-white" : "text-[var(--academy-ink)]",
          )}
        >
          {names}
        </p>
        <p
          className={cn(
            "truncate text-[11.5px]",
            tone === "dark" ? "text-white/75" : "text-[var(--academy-muted)]",
          )}
        >
          {orgs}
        </p>
      </div>
    </div>
  );
}

/** Single mentor — soft portrait + role for day cards. */
export function MentorChip({
  mentor,
  className,
}: {
  mentor: Mentor;
  className?: string;
}) {
  return (
    <div className={cn("mt-3 flex min-w-0 items-center gap-2.5", className)}>
      <Portrait
        mentor={mentor}
        size={28}
        ring="ring-2 ring-white shadow-[0_1px_2px_rgba(15,17,21,0.06)]"
      />
      <div className="min-w-0 flex-1 leading-snug">
        <p className="truncate text-[12.5px] font-medium text-[var(--academy-ink)]">
          {mentor.name}
        </p>
        <p className="truncate text-[11.5px] text-[var(--academy-muted)]">{mentor.org}</p>
      </div>
    </div>
  );
}

/**
 * Premium mentor pair — compact portrait left, copy right.
 * Always stacks to one column under `sm` so text never gets crushed.
 */
export function MentorGallery({
  mentors,
  eyebrow = "Mentors",
  className,
}: {
  mentors: readonly Mentor[];
  eyebrow?: string;
  className?: string;
}) {
  return (
    <section className={cn("flex flex-col gap-3", className)}>
      <p className="text-[11.5px] font-semibold tracking-[0.06em] text-[var(--academy-muted)] uppercase">
        {eyebrow}
      </p>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {mentors.map((mentor) => (
          <article
            key={mentor.id}
            className="flex min-w-0 items-center gap-3 rounded-2xl bg-[var(--academy-page-2,#f3f4f6)]/80 px-3 py-2.5 ring-1 ring-black/[0.035]"
          >
            <Portrait
              mentor={mentor}
              size={40}
              ring="ring-[1.5px] ring-white shadow-[0_1px_3px_rgba(15,17,21,0.1)]"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
                {mentor.name}
              </p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--academy-cyan)]">
                {mentor.role}
              </p>
              <p className="mt-0.5 text-[12px] text-[var(--academy-muted)]">{mentor.org}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
