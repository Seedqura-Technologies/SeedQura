import Link from "next/link";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { academyPage } from "@/learnings/content/academy-page";

/**
 * Track block — OpenAI Academy “skill path” card:
 * white floating card · soft shadow · mesh header flush to top · cyan audience · bold title · grey body.
 */
export function TrackCards() {
  const { items } = academyPage.home.tracks;

  return (
    <div className="academy-grid-tracks">
      {items.map((track) => (
        <Link
          key={track.id}
          href={track.href}
          className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[0_8px_28px_rgba(15,17,21,0.06)] ring-1 ring-black/[0.04] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(15,17,21,0.1)]"
        >
          <MeshGradient
            variant={track.mesh}
            className="aspect-[16/10] w-full shrink-0 rounded-none"
          />
          <div className="flex flex-1 flex-col gap-2.5 px-5 pt-5 pb-6 sm:px-6 sm:pt-6 sm:pb-7">
            <p className="text-[14px] font-medium text-[var(--academy-cyan)]">{track.audience}</p>
            <h3 className="text-[1.35rem] leading-[1.15] font-semibold tracking-[-0.03em] text-[var(--academy-ink)] sm:text-[1.5rem]">
              {track.title}
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[var(--academy-ink-2)]">
              {track.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
