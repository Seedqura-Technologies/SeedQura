import { Reveal } from "@/components/cgr/motion/Reveal";
import { SiteLink } from "@/components/cgr/SiteLink";
import { cgrPage } from "@/content/cgr-page";

/**
 * About — one statement, then one line per person.
 * Hierarchy: Leadership (Ansul, Vaibhav) → Research (Sudiksha, Srestha).
 */
export function AboutSection() {
  const { id, eyebrow, title, lede, groups, members, closing } = cgrPage.about;

  return (
    <section
      id={id}
      className="bg-black"
      style={{ paddingBlock: "clamp(5rem, 12vw, 8.5rem)" }}
    >
      <div className="mx-auto max-w-5xl px-[var(--page-gutter)]">
        <Reveal>
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-white/35">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-xl text-[clamp(1.85rem,4.5vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.04em] text-white">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-white/48 md:text-[1.05rem]">
            {lede}
          </p>
        </Reveal>

        <div className="mt-16 border-t border-white/10 md:mt-24">
          {groups.map((group, g) => (
            <Reveal key={group.id} delay={g * 0.06} y={18}>
              <div className="grid gap-x-8 border-b border-white/10 py-7 md:grid-cols-[7.5rem_minmax(0,1fr)] md:py-9">
                <h2 className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-white/30 md:pt-3">
                  {group.label}
                </h2>
                <ul className="mt-5 space-y-6 md:mt-0">
                  {members
                    .filter((m) => m.group === group.id)
                    .map((m) => (
                      <li
                        key={m.id}
                        className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 lg:grid-cols-[2.5rem_13rem_minmax(0,1fr)] lg:gap-x-6"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={m.image}
                          alt=""
                          width={40}
                          height={40}
                          className="row-span-2 h-10 w-10 rounded-full object-cover object-[center_18%] ring-1 ring-white/10 lg:row-span-1"
                        />
                        <div className="min-w-0">
                          <p className="text-[0.94rem] font-medium tracking-[-0.015em] text-white/92">
                            {m.name}
                          </p>
                          <p className="mt-0.5 text-[0.78rem] text-white/40">
                            {m.role}
                          </p>
                        </div>
                        <p className="col-start-2 text-[0.88rem] leading-relaxed text-white/48 lg:col-start-3">
                          {m.blurb}
                        </p>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 text-[0.9rem] text-white/42 md:mt-14">
            {closing.text}{" "}
            <SiteLink
              link={closing.link}
              className="text-white/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
            />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
