"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronRight,
  CircleQuestionMark,
  Database,
  FlaskConical,
  GraduationCap,
  Hammer,
  Home,
  Link2,
  MapPin,
  Microscope,
  School,
  Sparkles,
  Users,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/learnings/lib/cn";
import { AcademyBrandMark } from "@/learnings/components/AcademyBrand";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/learnings/ui/collapsible";
import { ScrollArea } from "@/learnings/ui/scroll-area";
import { academyPage, type NavIconKey } from "@/learnings/content/academy-page";

const ICONS: Record<NavIconKey, LucideIcon> = {
  home: Home,
  events: CalendarDays,
  courses: GraduationCap,
  content: MapPin,
  communities: Users,
  whatsNew: Sparkles,
  stories: BookOpen,
  work: Link2,
  education: School,
  builders: Hammer,
  healthcare: FlaskConical,
  research: Microscope,
  dataOps: Database,
  help: CircleQuestionMark,
};

function useIsActive() {
  const pathname = usePathname();
  return (href: string) => {
    if (href === "/academy") return pathname === "/academy";
    return pathname === href || pathname.startsWith(`${href}/`);
  };
}

function NavItem({
  href,
  label,
  icon,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: NavIconKey;
  active: boolean;
  onNavigate?: () => void;
}) {
  const Icon = ICONS[icon];
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] leading-tight transition-colors",
        active
          ? "bg-[var(--academy-cyan-soft)] font-semibold text-[var(--academy-cyan)]"
          : "font-medium text-[var(--academy-ink-2)] hover:bg-black/[0.035] hover:text-[var(--academy-ink)]",
      )}
    >
      <Icon
        className={cn(
          "size-4 shrink-0",
          active ? "text-[var(--academy-cyan)]" : "text-[var(--academy-muted)]",
        )}
        strokeWidth={1.75}
      />
      <span className="truncate">{label}</span>
    </Link>
  );
}

/** Nav body — shared by the desktop rail and the mobile sheet. */
export function AcademySidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { nav } = academyPage;
  const isActive = useIsActive();

  return (
    <nav className="flex flex-col gap-0.5 px-3 pb-4" aria-label="Seedqura Learnings">
      {nav.primary.map((link) => (
        <NavItem key={link.href} {...link} active={isActive(link.href)} onNavigate={onNavigate} />
      ))}

      <div className="my-2.5 h-px bg-[var(--academy-line)]" />

      {nav.groups.map((group) => {
        const Icon = ICONS[group.icon];
        return (
          <Collapsible key={group.label}>
            <CollapsibleTrigger
              className={cn(
                "group/nav flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] leading-tight font-medium text-[var(--academy-ink-2)] transition-colors",
                "hover:bg-black/[0.035] hover:text-[var(--academy-ink)]",
              )}
            >
              <Icon className="size-4 shrink-0 text-[var(--academy-muted)]" strokeWidth={1.75} />
              <span className="truncate">{group.label}</span>
              <ChevronRight
                className="ml-auto size-3.5 shrink-0 text-[var(--academy-muted-2)] transition-transform group-aria-expanded/nav:rotate-90"
                strokeWidth={2}
              />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-0.5 ml-[1.6rem] flex flex-col gap-0.5 border-l border-[var(--academy-line)] pl-2.5">
                {group.items.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={onNavigate}
                    className="rounded-md px-2 py-1.5 text-[13px] text-[var(--academy-muted)] transition-colors hover:bg-black/[0.035] hover:text-[var(--academy-ink)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}

      <div className="my-2.5 h-px bg-[var(--academy-line)]" />

      {nav.secondary.map((link) => (
        <NavItem key={link.href} {...link} active={isActive(link.href)} onNavigate={onNavigate} />
      ))}
    </nav>
  );
}

export function AcademySidebarFooter() {
  const { nav } = academyPage;
  return (
    <div className="px-3 pb-4">
      <Link
        href={nav.poweredByHref}
        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium text-[var(--academy-muted)] shadow-[0_1px_2px_rgba(16,24,40,0.06)] transition-colors hover:text-[var(--academy-ink)]"
      >
        {nav.poweredBy}
      </Link>
    </div>
  );
}

export function AcademySidebarBrand({ onNavigate }: { onNavigate?: () => void }) {
  const { nav } = academyPage;
  return (
    <Link
      href={nav.brandHref}
      onClick={onNavigate}
      className="flex h-14 items-center gap-2 px-4 text-[15px] font-semibold tracking-[-0.015em] text-[var(--academy-ink)]"
    >
      <AcademyBrandMark className="size-6" />
      <span className="truncate">{nav.brand}</span>
    </Link>
  );
}

/** Desktop rail — sticky, full-height, scrolls independently. Shows from xl up. */
export function AcademySidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-(--academy-sidebar) shrink-0 flex-col xl:flex">
      <AcademySidebarBrand />
      <ScrollArea className="flex-1 academy-no-scrollbar">
        <AcademySidebarNav />
      </ScrollArea>
      <AcademySidebarFooter />
    </aside>
  );
}
