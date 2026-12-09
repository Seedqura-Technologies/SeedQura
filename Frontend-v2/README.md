# Seedqura Frontend-v2

Isolated Next.js TypeScript frontend. Leaves production `../Frontend/` untouched.

## Surfaces (keep separate)

| Surface | URL | Look | Code |
|--------|-----|------|------|
| **Lab** (Seedqura) | `/`, `/about` | Dark cinematic editorial | `components/cgr` · `content/cgr-page.ts` |
| **Learnings** | `/academy/*` | Light OA-style shell | `components/academy` · `content/academy-page.ts` + `courses.ts` + `mentors.ts` |

Canonical map: [`src/structure/surfaces.ts`](src/structure/surfaces.ts)  
Public imports: `components/academy` and `components/cgr` barrel indexes.

## Lab link map

Every Lab href lives in `links` in `src/content/cgr-page.ts`; nav, footer, and CTAs render through `SiteLink`.

| Click | Goes to |
|-------|---------|
| Nav: Research / Products | `/#overview` / `/#series` |
| Nav: About · Footer: About | `/about` (`/team` redirects here) |
| Nav: Get in touch / Collaborate · Footer: Careers / Contact | Get in touch dialog → `mailto:gethelp.seedqura@gmail.com` |
| Footer: Learnings | `NEXT_PUBLIC_LEARNINGS_URL` (default `https://www.seedqura.com/academy`) |
| Footer: Winter workshop | Learnings `/events` |
| Footer: Research internship | Learnings `/courses/research-fellowship` |
| Footer: Privacy / Terms | `https://www.seedqura.com/privacy` / `/terms` |
| Footer: LinkedIn / X / Instagram | Company pages (new tab) |
| Health-a-thon tiles | LinkedIn company page (new tab) |

`/#contact` on any Lab page opens the Get in touch dialog.

**Rule:** content is data, components render, routes compose. Do not bury copy in JSX.

Stack: Next.js App Router · TypeScript · Tailwind v4 · shadcn/ui · Framer Motion · Instrument Sans (Learnings) · Geist (Lab).

## Responsive contract

Designed for phone → iPad 13″ → desktop → ultrawide, including browser zoom.

| Width | Behavior |
|-------|----------|
| &lt; 640 | 1-col stacks, sheet nav, full-width CTAs |
| 640–1279 | 2-col card grids; Learnings still uses sheet nav (iPad-friendly) |
| ≥ 1280 | Learnings left rail; 3–4 col grids |
| Ultrawide | Shell / measure caps — type never stretches edge-to-edge |

- Pinch / browser zoom allowed (`viewport.maximumScale: 5`)
- Fluid gutters + `clamp()` type; `min-w-0` + `overflow-x: clip` on shells
- Images default to `height: auto` (use `.media-fill` or absolute covers for framed media)
- Shared grids: `.academy-grid-tracks`, `.academy-grid-cards` in `globals.css`

## Requirements

- Node.js **20.9+**
- npm

```bash
nvm use 20
cd Frontend-v2
npm install
npm run dev
```

Open [http://localhost:3021](http://localhost:3021) · Learnings [http://localhost:3021/academy](http://localhost:3021/academy).

## Learnings routes

| Route | Purpose |
|--------|---------|
| `/academy` | Home — hero, tracks, just wrapped, events, content |
| `/academy/courses` | Full catalog |
| `/academy/courses/[courseId]` | Course detail |
| `/academy/events` | Upcoming + past / highlights |
| `/academy/content` | Stories / content rail |
| `/academy/communities` | Communities |
| `/academy/whats-new` | Changelog-style feed |

## Folder map

```
src/
  app/                  # Routes only — compose, don't invent UI here
    page.tsx            # Lab home
    about/              # Lab about (one line per person)
    academy/            # Learnings vertical (+ layout shell)
  components/
    cgr/                # Lab sections (barrel: index.ts)
    academy/            # Learnings sections (barrel: index.ts)
    ui/                 # shadcn primitives
    motion/             # Shared motion helpers
  content/              # All copy + IA (swap for CMS later)
  structure/            # Surface map + breakpoints for humans
  lib/                  # mesh, academy-events, utils
```

## Non-goals (this pass)

- No API / Supabase / Razorpay wiring in v2 Learnings (enroll CTAs are placeholders)
- No Vercel root switch — production still deploys from `Frontend/`
- No edits required to `Frontend/` or `Backend/` for this shell
