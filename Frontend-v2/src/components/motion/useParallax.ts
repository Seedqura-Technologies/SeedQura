"use client";

import type { RefObject } from "react";
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/** Smooth scroll-linked Y drift for collage tiles. */
export function useParallaxY(
  target: RefObject<HTMLElement | null>,
  range: [number, number],
): MotionValue<number> {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : range,
  );
  return useSpring(raw, { stiffness: 70, damping: 22, mass: 0.35 });
}
