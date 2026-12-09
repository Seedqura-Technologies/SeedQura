import { Reveal } from "@/components/cgr/motion/Reveal";
import { SectionPillNav } from "@/components/cgr/SectionPillNav";
import { cgrPage } from "@/content/cgr-page";

export function Hero() {
  const { title, lede } = cgrPage.hero;

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      style={{ minHeight: "100svh" }}
    >
      <div className="absolute inset-0">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Field Twin — farm-specific sight cinema from Seedqura"
          title="Field Twin preview"
        >
          <source src={cgrPage.media.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/25" />
          <div className="absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black to-transparent" />
        </div>
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="flex flex-1 items-center justify-center px-[var(--page-gutter)] pt-28">
          <Reveal className="mx-auto w-full max-w-[var(--measure)] text-center">
            <h1 className="display-title text-white">{title}</h1>
            <p className="mx-auto mt-6 text-[1.05rem] leading-relaxed text-white/80 md:mt-8 md:text-[1.125rem] md:leading-[1.65]">
              {lede}
            </p>
          </Reveal>
        </div>

        <div className="relative z-20 pb-8 md:pb-10">
          <SectionPillNav embed />
        </div>
      </div>
    </section>
  );
}
