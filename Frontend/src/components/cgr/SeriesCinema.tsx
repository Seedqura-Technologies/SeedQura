"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { useParallaxY } from "@/components/cgr/motion/useParallax";
import { cgrPage } from "@/content/cgr-page";
import { measured } from "@/content/cgr-layout";

type Frame = (typeof measured.seriesFan.frames)[number];

type FanMediaEntry = {
  src: string;
  video?: string;
  poster?: string;
  /** object-position + zoom origin, e.g. "14% 50%" */
  focus?: string;
  zoom?: number;
};

const ease = [0.22, 1, 0.36, 1] as const;

function FanMedia({
  src,
  video,
  poster,
  focus,
  zoom,
  active,
}: Partial<FanMediaEntry> & { active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !video) return;
    if (active) void el.play().catch(() => {});
    else el.pause();
  }, [active, video]);

  const fit = {
    objectPosition: focus,
    transformOrigin: focus,
    transform: zoom ? `scale(${zoom})` : undefined,
  };

  if (video) {
    return (
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        style={fit}
        muted
        loop
        playsInline
        poster={poster ?? src}
        preload="metadata"
      >
        <source src={video} type="video/mp4" />
      </video>
    );
  }
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
      style={fit}
    />
  );
}

function FanTile({
  frame,
  y,
  index,
  playing,
  children,
}: {
  frame: Frame;
  y: MotionValue<number>;
  index: number;
  playing: boolean;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const front = frame.z >= 5;
  // Burst outward when film takes over
  // Horizontal burst only — vertical stays on the parallax MotionValue
  const burstX = (frame.left + frame.width / 2 - 50) * 1.8;

  return (
    <motion.div
      className="absolute overflow-hidden bg-neutral-950 will-change-transform"
      style={{
        left: `${frame.left}%`,
        top: `${frame.top}%`,
        width: `${frame.width}%`,
        height: `${frame.height}%`,
        zIndex: frame.z,
        y: reduce || playing ? 0 : y,
        boxShadow: front
          ? "0 28px 60px rgba(0,0,0,0.55)"
          : "0 12px 28px rgba(0,0,0,0.35)",
      }}
      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
      whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      animate={
        playing
          ? {
              opacity: 0,
              scale: 0.86,
              x: burstX,
              filter: "blur(8px)",
            }
          : {
              opacity: 1,
              scale: 1,
              x: 0,
              filter: "blur(0px)",
            }
      }
      transition={{
        duration: playing ? 0.7 : 0.9,
        delay: playing ? index * 0.04 : index * 0.05,
        ease,
      }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
      />
    </motion.div>
  );
}

/**
 * OpenAI CGR cinema: mixed collage → Play video replaces it in-place.
 * No second video rectangle under the fan.
 */
export function SeriesCinema() {
  const { stageAspect, frames, title } = measured.seriesFan;
  const videoPlate = measured.seriesVideo;
  const media = cgrPage.media.seriesFan;
  const fieldEp =
    cgrPage.series.episodes.find((e) => e.id === "field-twin") ??
    cgrPage.series.episodes[0];

  const stageRef = useRef<HTMLDivElement>(null);
  const filmDesktopRef = useRef<HTMLVideoElement>(null);
  const filmMobileRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  const y1 = useParallaxY(stageRef, [22, -12]);
  const y2 = useParallaxY(stageRef, [30, -16]);
  const y3 = useParallaxY(stageRef, [40, -22]);
  const y5 = useParallaxY(stageRef, [52, -28]);
  const y6 = useParallaxY(stageRef, [64, -34]);
  const yFor = (z: number) =>
    z >= 6 ? y6 : z >= 5 ? y5 : z >= 3 ? y3 : z >= 2 ? y2 : y1;

  useEffect(() => {
    const desktop = filmDesktopRef.current;
    const mobile = filmMobileRef.current;
    if (!playing) {
      desktop?.pause();
      mobile?.pause();
      return;
    }
    // Wait a frame so AnimatePresence has mounted the film node
    const id = window.setTimeout(() => {
      const el =
        window.matchMedia("(min-width: 1024px)").matches
          ? desktop ?? filmDesktopRef.current
          : mobile ?? filmMobileRef.current;
      if (!el) return;
      el.currentTime = 0;
      void el.play().catch(() => setPlaying(false));
    }, 80);
    return () => window.clearTimeout(id);
  }, [playing]);

  const stop = () => {
    for (const el of [filmDesktopRef.current, filmMobileRef.current]) {
      if (!el) continue;
      el.pause();
      el.currentTime = 0;
    }
    setPlaying(false);
  };

  return (
    <div className="mt-16 md:mt-20">
      {/* Mobile: strip + play */}
      <div className="lg:hidden">
        <div className="flex items-end gap-2 overflow-x-auto px-[var(--page-gutter)] pb-3">
          {frames.map((f) => {
            const m = media[f.id as keyof typeof media] as FanMediaEntry;
            return (
              <div
                key={f.id}
                className="relative shrink-0 overflow-hidden bg-neutral-900"
                style={{
                  width: `${Math.max(f.width * 2.4, 78)}px`,
                  height: `${Math.max(f.height * 2.6, 140)}px`,
                }}
              >
                <FanMedia
                  {...m}
                  video={playing ? undefined : m.video}
                  active={!playing}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-6 px-[var(--page-gutter)]">
          {!playing ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#e8e8e8] px-4 py-2 text-[0.875rem] font-medium text-black"
            >
              <PlayIcon />
              Play video
            </button>
          ) : null}
        </div>
        <AnimatePresence>
          {playing ? (
            <motion.div
              className="relative mx-auto mt-6 overflow-hidden bg-black"
              style={{
                width: `min(100% - 2.5rem, ${videoPlate.widthPx}px)`,
                aspectRatio: videoPlate.aspect,
              }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55, ease }}
            >
              <video
                ref={filmMobileRef}
                className="absolute inset-0 h-full w-full object-cover"
                playsInline
                controls
                preload="metadata"
                poster={fieldEp.poster}
                onEnded={stop}
              >
                <source src={cgrPage.media.heroVideo} type="video/mp4" />
              </video>
              <CloseBtn onClick={stop} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Desktop: collage OR film in the same stage */}
      <div
        ref={stageRef}
        className="relative left-1/2 hidden w-screen -translate-x-1/2 overflow-x-clip lg:block"
        style={{
          paddingTop: reduce ? 0 : 36,
          paddingBottom: reduce ? 0 : 48,
        }}
      >
        <div className="relative w-full" style={{ aspectRatio: stageAspect }}>
          {/* Collage layer */}
          {frames.map((f, i) => {
            const m = media[f.id as keyof typeof media] as FanMediaEntry;
            return (
              <FanTile
                key={f.id}
                frame={f}
                y={yFor(f.z)}
                index={i}
                playing={playing}
              >
                <FanMedia {...m} active={!playing} />
              </FanTile>
            );
          })}

          <motion.div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
            style={{ zIndex: 4 }}
            animate={
              playing
                ? { opacity: 0, scale: 0.92, filter: "blur(6px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.55, ease }}
          >
            <div
              className="relative text-center leading-none"
              style={{
                textShadow:
                  "0 2px 24px rgba(0,0,0,0.65), 0 0 2px rgba(0,0,0,0.8)",
              }}
            >
              <span className="relative inline-block text-[clamp(5rem,12vw,8.5rem)] font-semibold tracking-[-0.06em] text-white">
                {title.label}
                {title.brush ? <BrushMark /> : null}
              </span>
              <span className="mt-3 block text-[clamp(1rem,1.7vw,1.35rem)] font-normal tracking-[0.02em] text-white/88">
                {title.sub}
              </span>
            </div>
          </motion.div>

          {/* Film layer — morphs into the stage, same cinema surface */}
          <AnimatePresence>
            {playing ? (
              <motion.div
                key="film"
                className="absolute overflow-hidden bg-black"
                style={{
                  left: `${videoPlate.leftPct}%`,
                  top: "50%",
                  width: `${(videoPlate.widthPx / 1440) * 100}%`,
                  aspectRatio: videoPlate.aspect,
                  zIndex: 20,
                  y: "-50%",
                }}
                initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                transition={{ duration: 0.75, ease, delay: 0.12 }}
              >
                <video
                  ref={filmDesktopRef}
                  className="absolute inset-0 h-full w-full object-cover"
                  playsInline
                  controls
                  preload="metadata"
                  poster={fieldEp.poster}
                  onEnded={stop}
                >
                  <source src={cgrPage.media.heroVideo} type="video/mp4" />
                </video>
                <CloseBtn onClick={stop} />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Play video — under collage, left of cluster (OpenAI) */}
        <div
          className="relative mx-auto mt-8"
          style={{
            width: "min(100% - 2.5rem, 1440px)",
            paddingLeft: "22%",
          }}
        >
          <AnimatePresence mode="wait">
            {!playing ? (
              <motion.button
                key="play"
                type="button"
                onClick={() => setPlaying(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#e8e8e8] px-4 py-2 text-[0.875rem] font-medium text-black transition-colors hover:bg-white"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                <PlayIcon />
                Play video
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <p className="body-copy mx-auto mt-8 max-w-[42rem] px-[var(--page-gutter)] text-center text-white/55 md:mt-10">
        {fieldEp.caption}
      </p>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-black" aria-hidden>
      <path d="M2.2 1.2v9.6L10.4 6 2.2 1.2Z" />
    </svg>
  );
}

function CloseBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute right-4 top-4 z-10 rounded-full bg-black/60 px-3 py-1.5 text-[0.75rem] text-white backdrop-blur-md transition-colors hover:bg-black/80"
    >
      Close
    </button>
  );
}

function BrushMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 72"
      className="pointer-events-none absolute -right-[0.18em] -top-[0.02em] h-[1.05em] w-auto text-white"
    >
      <path
        d="M18 6c4 8 10 22 14 34 3 9 8 20 16 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M28 10c5 10 9 20 12 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
