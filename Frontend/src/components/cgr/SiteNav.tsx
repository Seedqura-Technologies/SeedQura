"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteLink } from "@/components/cgr/SiteLink";
import { cgrPage } from "@/content/cgr-page";

/**
 * Lab chrome — research face only.
 * Learnings and programs live in the footer, not as a hero CTA.
 */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const { brand, links, cta } = cgrPage.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter] duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="flex h-16 w-full items-center px-[clamp(1rem,4vw,2rem)]">
        <div className="flex min-w-0 items-center gap-[clamp(1rem,3vw,2.25rem)]">
          <Link
            href="/"
            className="shrink-0 text-[17px] font-normal tracking-[-0.01em] text-white"
            aria-label="Seedqura"
          >
            {brand}
          </Link>

          <nav
            className="hidden min-w-0 items-center gap-8 xl:flex"
            aria-label="Primary"
          >
            {links.map((link) => (
              <SiteLink
                key={link.label}
                link={link}
                className="text-[17px] font-normal tracking-[-0.01em] text-white transition-opacity duration-200 hover:opacity-70"
              />
            ))}
          </nav>
        </div>

        <div className="min-w-0 flex-1" aria-hidden />

        <SiteLink
          link={cta}
          className="inline-flex h-9 items-center rounded-full bg-white px-5 text-[14px] font-medium leading-none text-black transition-colors hover:bg-white/90"
        />
      </div>
    </header>
  );
}
