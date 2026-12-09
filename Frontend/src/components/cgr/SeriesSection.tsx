"use client";

import { Reveal } from "@/components/cgr/motion/Reveal";
import { SeriesCinema } from "@/components/cgr/SeriesCinema";
import { cgrPage } from "@/content/cgr-page";

function ProductCard({
  name,
  subtitle,
  src,
  poster,
}: {
  name: string;
  subtitle: string;
  src: string;
  poster: string;
}) {
  return (
    <article className="group relative min-w-0 overflow-hidden bg-neutral-950">
      <div className="relative aspect-[9/16] w-full md:aspect-[3/4]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          preload="metadata"
          aria-label={`${name} — ${subtitle}`}
          title={name}
        >
          <source src={src} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
          <h3 className="text-[1.05rem] font-medium tracking-[-0.02em] text-white md:text-[1.15rem]">
            {name}
          </h3>
          <p className="mt-1 text-[0.85rem] text-white/60">{subtitle}</p>
        </div>
      </div>
    </article>
  );
}

/** Series: NeuroVision + Sampoorna product reels, then Field Twin fan + film. */
export function SeriesSection() {
  const { id, title, intro, episodes } = cgrPage.series;
  const products = cgrPage.media.products;

  return (
    <section
      id={id}
      className="scroll-mt-32 bg-black"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="page-shell-narrow text-center">
        <Reveal>
          <h2 className="section-title text-white">{title}</h2>
          <p className="body-copy mx-auto mt-6 text-white/72 md:mt-8">{intro}</p>
        </Reveal>
      </div>

      {/* NeuroVision (brain) + Sampoorna — primary clinic systems */}
      <Reveal className="mt-14 md:mt-20" y={24}>
        <div className="page-shell-wide">
          <p className="mb-6 text-center text-[0.7rem] font-medium uppercase tracking-[0.22em] text-white/40">
            Clinic systems
          </p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2 md:gap-12">
            {episodes
              .filter((e) => e.id === "neurovision" || e.id === "sampoorna")
              .map((ep) => (
                <div key={ep.id}>
                  <h3 className="text-[1.35rem] font-medium tracking-[-0.03em] text-white md:text-[1.6rem]">
                    {ep.title}
                  </h3>
                  <p className="body-copy mt-3 text-white/65">{ep.caption}</p>
                </div>
              ))}
          </div>
        </div>
      </Reveal>

      <SeriesCinema />
    </section>
  );
}
