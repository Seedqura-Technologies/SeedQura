import { Reveal } from "@/components/cgr/motion/Reveal";
import { SiteLink } from "@/components/cgr/SiteLink";
import { cgrPage } from "@/content/cgr-page";

/**
 * Incidental Health-a-thon note — one compact unit, not a gallery section.
 * Two small frames · Presenting + Special Recognition · LinkedIn.
 */
export function HealthathonStrip() {
  const { id, eyebrow, title, lede, link, items } = cgrPage.healthathon;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-black"
      style={{ paddingBlock: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
    >
      <div className="page-shell-wide">
        <Reveal y={16}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="min-w-0 max-w-sm">
              <p className="text-[0.6rem] font-medium uppercase tracking-[0.26em] text-white/28">
                {eyebrow}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2
                  id={`${id}-title`}
                  className="text-[0.98rem] font-medium tracking-[-0.02em] text-white/78 md:text-[1.05rem]"
                >
                  {title}
                </h2>
                <SiteLink
                  link={link}
                  className="text-[0.72rem] text-white/32 transition-colors hover:text-white/70"
                >
                  {link.label} <span aria-hidden>↗</span>
                </SiteLink>
              </div>
              <p className="mt-1.5 text-[0.78rem] leading-snug text-white/36">{lede}</p>
            </div>

            <ul className="flex shrink-0 items-center gap-1.5" aria-label={title}>
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label}, ${title} — Seedqura on LinkedIn (opens in a new tab)`}
                    className="group relative block h-[4.5rem] w-[6.75rem] overflow-hidden bg-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 sm:h-[5rem] sm:w-[7.5rem]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover brightness-[0.86] transition duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-100"
                      style={{ objectPosition: item.focus }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
