import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AcademyPage, AcademyPanel } from "@/learnings/components/AcademyPanel";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { PageHero } from "@/learnings/components/PageHero";
import { academyPage } from "@/learnings/content/academy-page";

export const metadata = {
  title: "What's new · Seedqura Learnings",
  description: academyPage.whatsNew.hero.lede,
};

export default function AcademyWhatsNewPage() {
  const { hero, items } = academyPage.whatsNew;

  return (
    <AcademyPage>
      <PageHero mesh={hero.mesh} title={hero.title} lede={hero.lede} />

      <AcademyPanel className="py-8 md:py-10">
        <div className="academy-container flex flex-col gap-4">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="academy-card group flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
            >
              <MeshGradient
                variant={item.mesh}
                className="h-28 w-full shrink-0 rounded-lg sm:h-20 sm:w-32"
              />
              <div className="flex min-w-0 flex-col gap-1.5">
                <p className="flex items-center gap-2 text-[12px] font-medium">
                  <span className="rounded-md bg-[var(--academy-cyan-soft)] px-2 py-0.5 text-[var(--academy-cyan-ink)]">
                    {item.tag}
                  </span>
                  <span className="text-[var(--academy-muted)]">{item.date}</span>
                </p>
                <h2 className="text-[15.5px] leading-snug font-semibold tracking-[-0.02em] text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
                  {item.title}
                </h2>
                <p className="text-[13.5px] leading-relaxed text-[var(--academy-muted)]">
                  {item.body}
                </p>
              </div>
              <ArrowRight
                className="ml-auto hidden size-4 shrink-0 text-[var(--academy-muted-2)] transition-colors group-hover:text-[var(--academy-cyan)] sm:block"
                strokeWidth={1.75}
              />
            </Link>
          ))}
        </div>
      </AcademyPanel>

      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
