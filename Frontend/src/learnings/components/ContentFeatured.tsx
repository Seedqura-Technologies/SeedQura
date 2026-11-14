import Link from "next/link";
import { cn } from "@/learnings/lib/cn";
import { AcademyMarkWhite } from "@/learnings/components/AcademyBrand";
import { ContentCard } from "@/learnings/components/LatestContent";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { Avatar, AvatarFallback } from "@/learnings/ui/avatar";
import { academyPage, type ContentItem } from "@/learnings/content/academy-page";

const TAG_TONES = [
  "bg-[#f1ecfe] text-[#6039c8]",
  "bg-[#e3f7ef] text-[#17795a]",
  "bg-[#e6f5fd] text-[#0a7aa6]",
  "bg-[#fdeef2] text-[#b63a63]",
];

function initials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

/** Large featured content block — same anatomy as ContentCard, bigger type. */
function Spotlight({ item }: { item: ContentItem }) {
  return (
    <Link href={item.href} className="group flex flex-col gap-3.5">
      <MeshGradient
        variant={item.mesh}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-[0_4px_16px_rgba(15,17,21,0.06)]"
      >
        <div className="relative z-10 flex h-full flex-col gap-2.5 p-5 sm:p-6">
          <AcademyMarkWhite className="size-5 text-white" />
          <div className="mt-auto flex max-w-[22rem] flex-col gap-1.5">
            <p className="text-[1.35rem] leading-snug font-semibold tracking-[-0.03em] text-white sm:text-[1.5rem]">
              {item.title}
            </p>
            {item.blurb ? (
              <p className="text-[13px] leading-snug text-white/85">{item.blurb}</p>
            ) : null}
          </div>
        </div>
        {item.duration ? (
          <span className="absolute right-3.5 bottom-3.5 z-10 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            {item.duration}
          </span>
        ) : null}
      </MeshGradient>

      {item.tags?.length ? (
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag, index) => (
            <span
              key={tag}
              className={cn(
                "rounded-md px-2 py-0.5 text-[11.5px] font-medium",
                TAG_TONES[index % TAG_TONES.length],
              )}
            >
              # {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <p className="text-[13.5px] font-medium text-[var(--academy-cyan)]">{item.type}</p>
        <h3 className="text-[clamp(1.3rem,2.2vw,1.65rem)] leading-tight font-semibold tracking-[-0.03em] text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
          {item.listTitle ?? item.title}
        </h3>
        <p className="text-[13px] text-[var(--academy-muted)]">{item.date}</p>
        {item.author ? (
          <div className="flex items-center gap-2 pt-0.5">
            <Avatar className="size-6">
              <AvatarFallback className="bg-[var(--academy-cyan-soft)] text-[10px] font-semibold text-[var(--academy-cyan-ink)]">
                {initials(item.author)}
              </AvatarFallback>
            </Avatar>
            <span className="text-[13px] text-[var(--academy-muted)]">{item.author}</span>
          </div>
        ) : null}
      </div>
    </Link>
  );
}

/** Content page: spotlight + two secondary cards + a right-hand link list. */
export function ContentFeatured() {
  const { featuredTitle, spotlight, secondary, links } = academyPage.content;

  return (
    <section className="academy-panel px-5 py-8 sm:px-8 md:py-10">
      <h2 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
        {featuredTitle}
      </h2>

      <div className="mt-5 grid gap-6 min-[900px]:grid-cols-2 xl:grid-cols-[1.7fr_1fr_1fr] xl:gap-7">
        <Spotlight item={spotlight} />

        <div className="flex flex-col gap-6">
          {secondary.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>

        <ul className="flex flex-col min-[900px]:col-span-2 xl:col-span-1">
          {links.map((item) => (
            <li key={item.id} className="border-b border-[var(--academy-line)] last:border-b-0">
              <Link href={item.href} className="group flex flex-col gap-1 py-4 first:pt-0">
                <p className="text-[14px] leading-snug font-medium text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
                  {item.title}
                </p>
                <p className="text-[12.5px] text-[var(--academy-muted)]">{item.author}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Content page: gradient collection tiles. */
export function ContentCollections() {
  const { collectionsTitle, collectionsSubtitle, collectionsCta, collections } =
    academyPage.content;

  return (
    <>
      <h2 className="pt-6 pb-1 text-center text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-[var(--academy-ink)]">
        {collectionsTitle}
      </h2>

      <section className="academy-panel px-5 py-8 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)]">
            {collectionsSubtitle}
          </h3>
          <Link
            href="/academy/courses"
            className="inline-flex items-center gap-0.5 text-[13.5px] font-medium text-[var(--academy-ink-2)] transition-colors hover:text-[var(--academy-cyan)]"
          >
            {collectionsCta} ›
          </Link>
        </div>

        <div className="mt-5 academy-grid-tracks">
          {collections.map((collection) => (
            <Link key={collection.id} href={collection.href} className="group flex flex-col gap-2.5">
              <MeshGradient
                variant={collection.mesh}
                className="aspect-16/10 w-full overflow-hidden rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
                  {collection.title}
                </p>
                <p className="text-[12.5px] text-[var(--academy-muted)]">{collection.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
