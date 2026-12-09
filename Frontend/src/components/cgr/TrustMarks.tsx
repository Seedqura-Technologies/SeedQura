"use client";

import { Reveal } from "@/components/cgr/motion/Reveal";
import { cgrPage } from "@/content/cgr-page";

function StartupIndiaMark() {
  return (
    <div className="flex items-center justify-center gap-2.5 text-white/92">
      <span className="text-[1.35rem] font-semibold tracking-[-0.04em] sm:text-[1.45rem]">
        #StartupIndia
      </span>
      <svg
        width="34"
        height="28"
        viewBox="0 0 34 28"
        fill="currentColor"
        aria-hidden
        className="opacity-95"
      >
        <rect x="0" y="16" width="8" height="12" rx="1.2" />
        <rect x="12" y="8" width="8" height="20" rx="1.2" />
        <rect x="24" y="0" width="8" height="28" rx="1.2" />
      </svg>
    </div>
  );
}

function UdyamMark() {
  return (
    <div className="flex items-center justify-center gap-3 text-white/92">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="18.25" stroke="currentColor" strokeWidth="1.4" />
        <circle
          cx="20"
          cy="20"
          r="13.25"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.4"
        />
        <path
          d="M13.2 12.2v9.4c0 4.1 2.9 6.7 6.8 6.7s6.8-2.6 6.8-6.7v-9.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="text-left leading-none">
        <p className="text-[1.15rem] font-semibold tracking-[0.08em] sm:text-[1.2rem]">
          UDYAM
        </p>
        <p className="mt-1.5 text-[0.62rem] font-medium tracking-[0.28em] text-white/45">
          MSME
        </p>
      </div>
    </div>
  );
}

function LlpMark() {
  return (
    <div className="flex items-center justify-center gap-3 text-white/92">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/trust/seedqura-mark-mono.svg?v=6"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 object-contain opacity-95"
      />
      <div className="text-left leading-none">
        <p className="text-[1.05rem] font-semibold tracking-[-0.02em]">Seedqura</p>
        <p className="mt-1.5 text-[0.62rem] font-medium tracking-[0.18em] text-white/45">
          LLP · ADA-3267
        </p>
      </div>
    </div>
  );
}

const marks = [
  {
    id: "dpiit",
    Mark: StartupIndiaMark,
    detail: "DPIIT Recognised",
    sub: "Department for Promotion of Industry and Internal Trade",
  },
  {
    id: "msme",
    Mark: UdyamMark,
    detail: "MSME Registered",
    sub: "Ministry of Micro, Small & Medium Enterprises",
  },
  {
    id: "llp",
    Mark: LlpMark,
    detail: "LLPIN ADA-3267",
    sub: "Registered limited liability partnership",
  },
] as const;

/**
 * Quiet recognition strip with monochrome wordmark lockups.
 * Colour official logos need DPIIT / ministry approval before use.
 */
export function TrustMarks() {
  const { trust } = cgrPage;

  return (
    <section
      id="recognition"
      aria-label="Institutional recognition"
      className="relative bg-black"
      style={{ paddingBlock: "clamp(4.5rem, 9vw, 7.5rem)" }}
    >
      <div className="mx-auto max-w-5xl px-[var(--page-gutter)]">
        <Reveal>
          <div className="mx-auto max-w-md text-center">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-white/30">
              {trust.eyebrow}
            </p>
            <h2 className="mt-4 text-[clamp(1.35rem,3.2vw,1.85rem)] font-medium tracking-[-0.035em] text-white/90">
              {trust.title}
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-white/42 md:text-[0.98rem]">
              {trust.lede}
            </p>
          </div>
        </Reveal>

        <div
          className="mx-auto mt-12 h-px w-24 bg-white/12 md:mt-14"
          aria-hidden
        />

        <ul className="mt-12 grid grid-cols-1 justify-items-center gap-12 sm:mt-14 sm:grid-cols-3 sm:items-start sm:gap-8">
          {marks.map((mark, i) => (
            <Reveal key={mark.id} delay={i * 0.06} y={18}>
              <li className="group flex w-full max-w-[16rem] flex-col items-center text-center">
                <div className="flex h-14 w-full items-center justify-center opacity-90 transition-opacity duration-500 group-hover:opacity-100">
                  <mark.Mark />
                </div>
                <p className="mt-6 text-[0.84rem] font-medium tracking-[-0.015em] text-white/68">
                  {mark.detail}
                </p>
                <p className="mt-1.5 max-w-[13.5rem] text-[0.72rem] leading-snug text-white/28">
                  {mark.sub}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.14}>
          <p className="mt-14 text-center text-[0.68rem] tracking-[0.04em] text-white/20">
            Seedqura Technologies LLP · Defense Colony, Roorkee
          </p>
        </Reveal>
      </div>
    </section>
  );
}
