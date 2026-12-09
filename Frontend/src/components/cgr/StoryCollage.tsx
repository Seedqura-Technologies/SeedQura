"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { MediaFrame } from "@/components/cgr/MediaFrame";
import { useParallaxY } from "@/components/cgr/motion/useParallax";
import { cgrPage } from "@/content/cgr-page";
import { measured } from "@/content/cgr-layout";

type FrameKey = keyof typeof measured.collage.frames;

const frames = measured.collage.frames;

function CoverVideo({
  src,
  poster,
  alt,
  focus,
  zoom,
}: {
  src: string;
  poster?: string;
  alt: string;
  /** object-position + zoom origin, e.g. "50% 70%" */
  focus?: string;
  zoom?: number;
}) {
  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      style={{
        objectPosition: focus,
        transformOrigin: focus,
        transform: zoom ? `scale(${zoom})` : undefined,
      }}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      preload="metadata"
      aria-label={alt}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

function MarkerOverlay() {
  const markers = cgrPage.story.markers;
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] flex flex-col justify-end gap-[0.35em] bg-gradient-to-t from-black/70 via-black/10 to-transparent p-[8%] lg:pb-[20%]">
      <div className="marker-script flex flex-col gap-[0.35em] text-[clamp(0.85rem,1.5vw,1.2rem)] text-[var(--accent-marker)]">
        {markers.map((word, i) => (
          <span
            key={word}
            className="relative w-fit"
            style={{
              marginLeft: `${(i % 3) * 0.25}rem`,
              transform: `rotate(${i % 2 === 0 ? -2.2 : 1.6}deg)`,
            }}
          >
            {word === "Sight" && (
              <span
                className="pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full border-[2.5px] border-[var(--accent-marker)]"
                aria-hidden
              />
            )}
            {word === "Precision" && (
              <span
                className="absolute -bottom-0.5 left-0 h-[0.32em] w-full bg-[var(--accent-marker)]"
                aria-hidden
              />
            )}
            {(word === "Knowing" || word === "Rest" || word === "Dignity") && (
              <span
                className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-[var(--accent-marker)] opacity-85"
                aria-hidden
              />
            )}
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

function FrameCaption({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] bg-gradient-to-t from-black/75 via-black/20 to-transparent px-3 pb-3 pt-10">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/75">
        {label}
      </p>
    </div>
  );
}

function ParallaxFrame({
  id,
  y,
  children,
  className = "",
}: {
  id: FrameKey;
  y: MotionValue<number>;
  children: ReactNode;
  className?: string;
}) {
  const f = frames[id];
  const reduce = useReducedMotion();
  // Bleed past the viewport is clipped anyway; clamping keeps the cover crop
  // and captions inside the part of the tile that is actually on screen.
  const left = Math.max(f.left, 0);
  const right = Math.min(f.left + f.width, 100);

  return (
    <motion.div
      className={`absolute overflow-hidden bg-neutral-950 will-change-transform ${className}`}
      style={{
        left: `${left}%`,
        top: `${f.top}%`,
        width: `${right - left}%`,
        height: `${f.height}%`,
        zIndex: f.z,
        y: reduce ? 0 : y,
        boxShadow: "0 24px 48px rgba(0,0,0,0.4)",
      }}
      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
      whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MobileTile({
  ratio,
  className,
  children,
  delay,
}: {
  ratio: string;
  className?: string;
  children: ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <MediaFrame ratio={ratio}>{children}</MediaFrame>
    </motion.div>
  );
}

/**
 * Overview collage — OpenAI CGR stagger + scroll rise.
 * Four living tiles: 3D brain, NeuroVision AR, Sampoorna, Field Twin.
 */
export function StoryCollage() {
  const { collage } = cgrPage.media;
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const yMarkers = useParallaxY(stageRef, [56, -32]);
  const yTrack = useParallaxY(stageRef, [80, -24]);
  const yPortrait = useParallaxY(stageRef, [68, -48]);
  const yTelemetry = useParallaxY(stageRef, [92, -28]);

  const brain3d = (
    <>
      <CoverVideo
        src={collage.brain3d}
        poster={collage.brain3dPoster}
        alt="NeuroVision 3D cerebral vasculature"
      />
      <MarkerOverlay />
    </>
  );

  const brainAr = (
    <>
      <CoverVideo
        src={collage.brainAr}
        poster={collage.brainArPoster}
        alt="NeuroVision AR overlay"
        focus="50% 75%"
        zoom={1.16}
      />
      <FrameCaption label="NeuroVision AR" />
    </>
  );

  const sampoorna = (
    <>
      <CoverVideo
        src={collage.sampoorna}
        poster={collage.sampoornaPoster}
        alt="Sampoorna companion"
      />
      <FrameCaption label="Sampoorna" />
    </>
  );

  const field = (
    <>
      <CoverVideo
        src={collage.field}
        poster={collage.fieldPoster}
        alt="Field Twin agricultural sight"
      />
      <FrameCaption label="Field Twin" />
    </>
  );

  return (
    <>
      {/* Mobile: stacked, staggered entrance */}
      <div className="flex flex-col gap-4 lg:hidden">
        <MobileTile
          ratio={String(frames.markers.aspect)}
          delay={0}
        >
          {brain3d}
        </MobileTile>
        <MobileTile ratio={String(frames.track.aspect)} delay={0.08}>
          {brainAr}
        </MobileTile>
        <MobileTile ratio={String(frames.portrait.aspect)} delay={0.14}>
          {sampoorna}
        </MobileTile>
        <MobileTile
          ratio={String(frames.telemetry.aspect)}
          className="w-[85%] self-end"
          delay={0.2}
        >
          {field}
        </MobileTile>
      </div>

      {/* Desktop: measured absolute collage + per-tile scroll rise */}
      <div
        ref={stageRef}
        className="relative left-1/2 hidden w-screen -translate-x-1/2 overflow-x-clip overflow-y-visible lg:block"
        style={{
          // Extra vertical room so parallax travel doesn’t clip hard
          paddingTop: reduce ? 0 : 48,
          paddingBottom: reduce ? 0 : 64,
        }}
      >
        <div
          className="relative w-full"
          style={{ aspectRatio: measured.collage.stageAspect }}
        >
          <ParallaxFrame id="markers" y={yMarkers}>
            {brain3d}
          </ParallaxFrame>
          <ParallaxFrame id="track" y={yTrack}>
            {brainAr}
          </ParallaxFrame>
          <ParallaxFrame id="portrait" y={yPortrait}>
            {sampoorna}
          </ParallaxFrame>
          <ParallaxFrame id="telemetry" y={yTelemetry}>
            {field}
          </ParallaxFrame>
        </div>
      </div>
    </>
  );
}
