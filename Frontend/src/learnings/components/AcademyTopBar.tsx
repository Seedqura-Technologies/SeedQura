"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { AcademyBrandMark } from "@/learnings/components/AcademyBrand";
import {
  AcademySidebarFooter,
  AcademySidebarNav,
} from "@/learnings/components/AcademySidebar";
import { Button } from "@/learnings/ui/button";
import { Input } from "@/learnings/ui/input";
import { ScrollArea } from "@/learnings/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/learnings/ui/sheet";
import { CtaLink } from "@/learnings/lib/cta-link";
import { academyPage } from "@/learnings/content/academy-page";

export function AcademyTopBar() {
  const { nav } = academyPage;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--academy-page)_88%,transparent)] supports-backdrop-filter:backdrop-blur-md">
      <div className="flex h-14 items-center gap-2 px-(--academy-gutter)">
        {/* Mobile: drawer trigger + brand */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation"
              className="size-9 rounded-lg text-[var(--academy-ink)] hover:bg-black/[0.05] xl:hidden"
            >
              <Menu className="size-5" strokeWidth={1.75} />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-[min(100%,17.5rem)] gap-0 border-[var(--academy-line)] bg-[var(--academy-page-2)] p-0 text-[var(--academy-ink)]"
          >
            <SheetHeader className="px-4 py-3.5 text-left">
              <SheetTitle className="flex items-center gap-2 text-[15px] font-semibold text-[var(--academy-ink)]">
                <AcademyBrandMark className="size-6" />
                {nav.brand}
              </SheetTitle>
            </SheetHeader>
            <ScrollArea className="flex-1 academy-no-scrollbar">
              <AcademySidebarNav onNavigate={() => setOpen(false)} />
            </ScrollArea>
            <AcademySidebarFooter />
          </SheetContent>
        </Sheet>

        <Link
          href={nav.brandHref}
          className="flex min-w-0 items-center gap-2 text-[15px] font-semibold tracking-[-0.015em] text-[var(--academy-ink)] xl:hidden"
        >
          <AcademyBrandMark className="size-6" />
          <span className="truncate">{nav.brandShort}</span>
        </Link>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <form
            role="search"
            className="relative hidden w-[180px] sm:block lg:w-[240px]"
            onSubmit={(event) => event.preventDefault()}
          >
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--academy-muted-2)]"
              aria-hidden
            />
            <Input
              type="search"
              placeholder={nav.searchPlaceholder}
              aria-label="Search Seedqura Learnings"
              className="h-9 rounded-full border-[var(--academy-line)] bg-white pr-3 pl-8.5 text-[13px] text-[var(--academy-ink)] shadow-[0_1px_2px_rgba(16,24,40,0.04)] placeholder:text-[var(--academy-muted-2)] focus-visible:border-[var(--academy-cyan)] focus-visible:ring-[var(--academy-cyan)]/20"
            />
          </form>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Search"
            className="size-9 rounded-full text-[var(--academy-ink)] hover:bg-black/[0.05] sm:hidden"
          >
            <Search className="size-4" strokeWidth={1.75} />
          </Button>

          <Button
            asChild
            className="h-9 rounded-full bg-[var(--academy-cyan)] px-4 text-[13px] font-medium text-white hover:bg-[var(--academy-cyan)]/90"
          >
            <CtaLink href={nav.joinHref}>{nav.join}</CtaLink>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="h-9 rounded-lg px-2.5 text-[13.5px] font-medium text-[var(--academy-ink)] hover:bg-black/[0.05]"
          >
            <Link href="/login">{nav.signIn}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
