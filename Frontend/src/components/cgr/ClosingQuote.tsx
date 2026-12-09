import { Reveal } from "@/components/cgr/motion/Reveal";
import { cgrPage } from "@/content/cgr-page";

export function ClosingQuote() {
  const { text, name, role } = cgrPage.closing;
  const images = cgrPage.media.closing;

  return (
    <section className="bg-black" style={{ paddingBlock: "var(--section-y)" }}>
      <div className="page-shell">
        <Reveal>
          <blockquote className="page-shell-narrow mx-auto text-center">
            <p className="quote-copy text-white">“{text}”</p>
            <footer className="mt-10">
              <cite className="not-italic">
                <span className="block text-[0.95rem] font-medium text-white">
                  {name}
                </span>
                <span className="mt-1 block text-[0.9rem] text-white/50">
                  {role}
                </span>
              </cite>
            </footer>
          </blockquote>
        </Reveal>
      </div>

      <div className="page-shell-wide mt-16 grid gap-4 md:mt-24 md:grid-cols-2">
        <Reveal y={28}>
          <div className="relative aspect-[16/9] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.knowing}
              alt="Where knowing becomes real"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal y={28} delay={0.05}>
          <div className="relative aspect-[16/9] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.field}
              alt="Field in real light"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
