import { Reveal } from "@/components/cgr/motion/Reveal";
import { SiteLink } from "@/components/cgr/SiteLink";
import { cgrPage } from "@/content/cgr-page";

/**
 * Quiet three-frame participation strip. Every tile opens Seedqura on LinkedIn.
 * Phone: snap row (next frame peeks) · sm+: three equal frames.
 */
export function HealthathonStrip() {
  const { id, eyebrow, title, lede, link, items } = cgrPage.healthathon;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-black"
      style={{ paddingBlock: "clamp(3.5rem, 8vw, 6.5rem)" }}
    >
      <div className="page-shell-wide">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-md">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-white/30">
                {eyebrow}
              </p>
              <h2
                id={`${id}-title`}
                className="mt-4 text-[clamp(1.35rem,3.2vw,1.85rem)] font-medium tracking-[-0.035em] text-white/90"
              >
                {title}
              </h2>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-white/42 md:text-[0.98rem]">
                {lede}
              </p>
            </div>
            <SiteLink
              link={link}
              className="w-fit shrink-0 text-[0.84rem] text-white/45 transition-colors hover:text-white/85"
            >
              {link.label} <span aria-hidden>↗</span>
            </SiteLink>
          </div>
        </Reveal>

        {/* One reveal for the row: per-tile reveals keep the peeking frame hidden on phones. */}
        <Reveal className="mt-10 md:mt-12" y={20} delay={0.06}>
          <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            {items.map((item) => (
              <li key={item.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label}, ${title} — Seedqura on LinkedIn (opens in a new tab)`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-neutral-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover brightness-[0.88] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100"
                      style={{ objectPosition: item.focus }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-[0.8rem]">
                    <span className="text-white/55 transition-colors group-hover:text-white/90">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="text-white/20 transition-colors group-hover:text-white/70"
                    >
                      ↗
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
