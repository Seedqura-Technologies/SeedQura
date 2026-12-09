"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { cgrPage } from "@/content/cgr-page";

type SectionId = (typeof cgrPage.sectionNav)[number]["id"];

const HEADER_H = 64;
const PIN_TOP = HEADER_H + 12;

function PillNav({
  active,
  hover,
  setHover,
}: {
  active: SectionId;
  hover: SectionId | null;
  setHover: (id: SectionId | null) => void;
}) {
  const target = hover ?? active;

  return (
    <LayoutGroup id="section-pills">
      <nav
        className="pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-white/[0.14] bg-black/90 p-1 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Sections"
        onMouseLeave={() => setHover(null)}
      >
        {cgrPage.sectionNav.map((item) => {
          const on = target === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onMouseEnter={() => setHover(item.id)}
              className="relative whitespace-nowrap rounded-full px-4 py-2 text-[0.8125rem] font-medium text-white"
            >
              {on ? (
                <motion.span
                  layoutId="section-pill-hl"
                  className="absolute inset-0 rounded-full bg-[#2a2a2a]"
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 34,
                    mass: 0.55,
                  }}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </LayoutGroup>
  );
}

/**
 * Single pill bar: follows the hero anchor on scroll, then pins under the
 * header. Position updates on the DOM (no React re-render per frame).
 */
export function SectionPillNav({ embed = false }: { embed?: boolean }) {
  const [active, setActive] = useState<SectionId>(cgrPage.sectionNav[0].id);
  const [hover, setHover] = useState<SectionId | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef(false);

  useEffect(() => {
    if (embed) return;

    // Only scroll-spy sections that live on this page (skip /about etc.)
    const pageSections = cgrPage.sectionNav
      .filter((s) => s.href.startsWith("#") || s.href.startsWith("/#"))
      .map((s) => s.id);
    const sections = pageSections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const sync = () => {
      const anchor = document.getElementById("section-pill-anchor");
      const wrap = wrapRef.current;
      if (anchor && wrap) {
        const y = anchor.getBoundingClientRect().top;
        const next = Math.max(PIN_TOP, y);
        wrap.style.top = `${next}px`;
        wrap.style.opacity = "1";

        const nowPinned = next <= PIN_TOP + 0.5;
        if (nowPinned !== pinnedRef.current) {
          pinnedRef.current = nowPinned;
          wrap.dataset.pinned = nowPinned ? "true" : "false";
        }
      }

      let current: SectionId = pageSections[0] ?? cgrPage.sectionNav[0].id;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = el.id as SectionId;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [embed]);

  if (embed) {
    return (
      <div
        id="section-pill-anchor"
        className="flex justify-center opacity-0"
        aria-hidden
      >
        <div className="h-[44px] w-[min(100%,22rem)]" />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed inset-x-0 z-40 flex justify-center px-4 opacity-0 data-[pinned=true]:[&>div]:shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
      style={{ top: PIN_TOP }}
      data-pinned="false"
    >
      <div className="pointer-events-auto transition-shadow duration-300">
        <PillNav active={active} hover={hover} setHover={setHover} />
      </div>
    </div>
  );
}
