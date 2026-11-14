import Link from "next/link";
import { AcademyMarkWhite } from "@/learnings/components/AcademyBrand";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { academyPage, type ContentItem } from "@/learnings/content/academy-page";

const HOME_ITEMS: ContentItem[] = [
  academyPage.content.spotlight,
  ...academyPage.content.secondary,
].slice(0, 3);

/**
 * Content / video block — OpenAI Academy content card:
 * rounded mesh thumb · mark · title · blurb · duration badge · cyan type · bold title · grey date.
 */
export function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link href={item.href} className="group flex flex-col gap-3.5">
      <MeshGradient
        variant={item.mesh}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-[0_4px_16px_rgba(15,17,21,0.06)]"
      >
        <div className="relative z-10 flex h-full flex-col gap-2.5 p-4 sm:p-5">
          <AcademyMarkWhite className="size-[18px] text-white" />
          <div className="mt-auto flex max-w-[18rem] flex-col gap-1.5">
            <p className="text-[1.05rem] leading-snug font-semibold tracking-[-0.02em] text-white sm:text-[1.125rem]">
              {item.title}
            </p>
            {item.blurb ? (
              <p className="text-[12.5px] leading-snug text-white/85">{item.blurb}</p>
            ) : item.author ? (
              <p className="text-[12.5px] leading-snug text-white/85">{item.author}</p>
            ) : null}
          </div>
        </div>
        {item.duration ? (
          <span className="absolute right-3 bottom-3 z-10 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            {item.duration}
          </span>
        ) : null}
      </MeshGradient>

      <div className="flex flex-col gap-1.5 px-0.5">
        <p className="text-[13.5px] font-medium text-[var(--academy-cyan)]">{item.type}</p>
        <h3 className="text-[15.5px] leading-snug font-semibold tracking-[-0.02em] text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
          {item.listTitle ?? item.title}
        </h3>
        <p className="text-[13px] text-[var(--academy-muted)]">{item.date}</p>
      </div>
    </Link>
  );
}

/** Home: three latest-content cards. */
export function LatestContent() {
  return (
    <div className="academy-grid-cards gap-6">
      {HOME_ITEMS.map((item) => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
