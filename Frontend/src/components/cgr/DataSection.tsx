"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/cgr/motion/Reveal";
import { useParallaxY } from "@/components/cgr/motion/useParallax";
import { measured } from "@/content/cgr-layout";
import { cgrPage } from "@/content/cgr-page";

function Cover({ src, label }: { src: string; label?: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-neutral-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label ? `${label} — Seedqura research` : "Seedqura research visual"}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {label ? (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-[0.65rem] uppercase tracking-[0.18em] text-white/50">
          {label}
        </span>
      ) : null}
    </div>
  );
}

/** Soft twin particle field — tech vibe without heavy 3D. */
function ParticleTwin() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let alive = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const dots = Array.from({ length: 1200 }, (_, i) => {
      const t = i / 1200;
      const lane = Math.sin(i * 0.41) * 0.28;
      return {
        x: 0.5 + lane + (Math.random() - 0.5) * 0.1,
        y: 0.1 + t * 0.8,
        r: 0.4 + Math.random() * 1.1,
        a: 0.12 + Math.random() * 0.5,
        tw: Math.random() * Math.PI * 2,
      };
    });

    const draw = (t: number) => {
      if (!alive) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const pulse = 0.55 + 0.45 * Math.sin(t * 0.0015 + d.tw);
        ctx.beginPath();
        ctx.fillStyle = `rgba(200,230,210,${d.a * pulse})`;
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative mx-auto w-[min(100%-2rem,86rem)]">
      <div className="relative aspect-[1376/585] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cgrPage.media.tech.car}
          alt="Field Twin — living farm memory behind Seedqura signal fusion"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
        {measured.hotspots.map((h) => (
          <div
            key={h.label}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${h.top}%`, left: `${h.left}%` }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[0.72rem] text-white/90 backdrop-blur-md">
              {h.label}
              <span className="h-1.5 w-1.5 bg-white/80" aria-hidden />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StaggerPair({
  stageAspect,
  a,
  b,
  aSrc,
  bSrc,
  aLabel,
  bLabel,
}: {
  stageAspect: string;
  a: { left: number; top: number; width: number; height: number; z: number };
  b: { left: number; top: number; width: number; height: number; z: number };
  aSrc: string;
  bSrc: string;
  aLabel?: string;
  bLabel?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const yA = useParallaxY(stageRef, [48, -28]);
  const yB = useParallaxY(stageRef, [72, -40]);

  return (
    <div
      ref={stageRef}
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip"
      style={{
        paddingTop: reduce ? 0 : 24,
        paddingBottom: reduce ? 0 : 32,
      }}
    >
      <div className="relative w-full" style={{ aspectRatio: stageAspect }}>
        <motion.div
          className="absolute overflow-hidden will-change-transform"
          style={{
            left: `${a.left}%`,
            top: `${a.top}%`,
            width: `${a.width}%`,
            height: `${a.height}%`,
            zIndex: a.z,
            y: reduce ? 0 : yA,
            boxShadow: "0 28px 56px rgba(0,0,0,0.45)",
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <Cover src={aSrc} label={aLabel} />
        </motion.div>
        <motion.div
          className="absolute overflow-hidden will-change-transform"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.width}%`,
            height: `${b.height}%`,
            zIndex: b.z,
            y: reduce ? 0 : yB,
            boxShadow: "0 28px 56px rgba(0,0,0,0.45)",
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Cover src={bSrc} label={bLabel} />
        </motion.div>
      </div>
    </div>
  );
}

export function DataSection() {
  const { id, title, body, secondary, quote } = cgrPage.data;
  const { victory, overlap } = measured.techPairs;
  const tech = cgrPage.media.tech;

  return (
    <section
      id={id}
      className="scroll-mt-32 bg-black"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div
        className="mx-auto px-[var(--page-gutter)]"
        style={{ maxWidth: measured.text.maxWidthPx }}
      >
        <Reveal>
          <h2 className="section-title text-white">{title}</h2>
          <div className="mt-8 space-y-5 md:mt-10">
            <p className="body-copy text-white/75">{body}</p>
            <p className="body-copy text-white/50">{secondary}</p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16 md:mt-24" y={28}>
        <ParticleTwin />
      </Reveal>

      <Reveal className="mt-20 hidden md:block md:mt-28" y={32}>
        <StaggerPair
          stageAspect={victory.stageAspect}
          a={victory.left}
          b={victory.right}
          aSrc={tech.confetti}
          bSrc={tech.tire}
          aLabel="Uneven blocks"
          bLabel="Leaf CV"
        />
      </Reveal>

      <div className="mt-14 grid gap-4 px-[var(--page-gutter)] md:hidden">
        <div className="aspect-[3/4] overflow-hidden">
          <Cover src={tech.confetti} label="Uneven blocks" />
        </div>
        <div className="ml-auto aspect-square w-[78%] overflow-hidden">
          <Cover src={tech.tire} label="Leaf CV" />
        </div>
      </div>

      <Reveal className="mt-24 md:mt-32">
        <blockquote className="page-shell-narrow mx-auto text-center">
          <p className="quote-copy text-white">“{quote.text}”</p>
          <footer className="mt-8">
            <cite className="not-italic">
              <span className="block text-[0.95rem] font-medium text-white">
                {quote.name}
              </span>
              <span className="mt-1 block text-[0.9rem] text-white/50">
                {quote.role}
              </span>
            </cite>
          </footer>
        </blockquote>
      </Reveal>

      <Reveal className="mt-20 hidden md:block md:mt-28" y={32}>
        <StaggerPair
          stageAspect={overlap.stageAspect}
          a={overlap.plot}
          b={overlap.photo}
          aSrc={tech.plot}
          bSrc={tech.garage}
          aLabel="Scout view"
          bLabel="Clinic proof"
        />
      </Reveal>

      <div className="mt-14 grid gap-4 px-[var(--page-gutter)] md:hidden">
        <div className="aspect-[5/4] overflow-hidden">
          <Cover src={tech.plot} label="Scout view" />
        </div>
        <div className="ml-auto aspect-[3/4] w-[85%] overflow-hidden">
          <Cover src={tech.garage} label="Clinic proof" />
        </div>
      </div>
    </section>
  );
}
