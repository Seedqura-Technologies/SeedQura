#!/usr/bin/env node
/**
 * Seedqura marketing blitz scaffolder
 *
 * Creates docs/marketing/drafts/blitz-YYYY-MM/ with INDEX + stub files
 * and UTM-ready enroll links from Frontend/data/courses.json.
 *
 * Usage (from repo root):
 *   node Frontend/scripts/marketing-blitz.mjs
 *   node Frontend/scripts/marketing-blitz.mjs --month 2026-09 --days 14
 *   node Frontend/scripts/marketing-blitz.mjs --hero frameworks-lab
 *
 * Does NOT post to LinkedIn/X. Stubs are filled by Cursor seedqura-blitz skill.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const COURSES_PATH = path.join(ROOT, "Frontend/data/courses.json");
const DRAFTS_ROOT = path.join(ROOT, "docs/marketing/drafts");

const FELLOWSHIP_FORM = "https://forms.gle/TXSXgLLYj4Wjnxjg7";

function parseArgs(argv) {
  const out = { month: null, days: 14, hero: "frameworks-lab" };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--month") out.month = argv[++i];
    else if (a === "--days") out.days = Number(argv[++i]) || 14;
    else if (a === "--hero") out.hero = argv[++i];
  }
  if (!out.month) {
    const d = new Date();
    out.month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }
  if (![7, 14].includes(out.days)) out.days = 14;
  return out;
}

function utm(url, { source, campaign, content }) {
  const u = new URL(url);
  u.searchParams.set("utm_source", source);
  u.searchParams.set("utm_medium", "organic");
  u.searchParams.set("utm_campaign", campaign);
  u.searchParams.set("utm_content", content);
  return u.toString();
}

function loadCourses() {
  const data = JSON.parse(fs.readFileSync(COURSES_PATH, "utf8"));
  return Object.fromEntries(data.courses.map((c) => [c.id, c]));
}

/** 14-day default schedule — hero lab first, then rotate */
function schedule14(hero, courses, campaign) {
  const second =
    hero === "frameworks-lab"
      ? "signal-lab"
      : hero === "signal-lab"
        ? "frameworks-lab"
        : "frameworks-lab";
  const plan = [
    { day: 1, channel: "linkedin", course: hero, angle: "spotlight" },
    { day: 1, channel: "x", course: hero, angle: "hook" },
    { day: 2, channel: "x-thread", course: hero, angle: "ship" },
    { day: 3, channel: "linkedin", course: hero, angle: "weekend-live" },
    { day: 4, channel: "x", course: hero, angle: "proof" },
    { day: 5, channel: "linkedin", course: second, angle: "spotlight" },
    { day: 6, channel: "x", course: second, angle: "hook" },
    { day: 7, channel: "x", course: "groundtruth-lab", angle: "hook" },
    { day: 8, channel: "linkedin", course: "research-fellowship", angle: "apply" },
    { day: 9, channel: "x-thread", course: "research-fellowship", angle: "apply" },
    { day: 10, channel: "linkedin", course: "all", angle: "founder-bridge" },
    { day: 11, channel: "x", course: "all", angle: "catalog" },
    { day: 12, channel: "linkedin", course: hero, angle: "enroll-push" },
    { day: 13, channel: "x", course: hero, angle: "enroll-push" },
    { day: 14, channel: "linkedin", course: "all", angle: "metrics-reminder" },
  ];

  return plan.map((p) => {
    const c = courses[p.course];
    const content = `${p.course}-${p.angle}`.replace(/all-/, "catalog-");
    let link = "https://www.seedqura.com/academy";
    if (p.course === "research-fellowship") {
      link = FELLOWSHIP_FORM;
    } else if (p.course !== "all" && c) {
      link = `https://www.seedqura.com/enroll/${p.course}`;
    }
    const source = p.channel.startsWith("x") ? "x" : "linkedin";
    const tracked =
      p.course === "research-fellowship"
        ? FELLOWSHIP_FORM
        : utm(link, { source, campaign, content });
    return { ...p, link: tracked, priceDisplay: c?.priceDisplay ?? "—", name: c?.name ?? "Seedqura Learnings" };
  });
}

function schedule7(hero, courses, campaign) {
  return schedule14(hero, courses, campaign).filter((p) => p.day <= 7);
}

function stubBody(item, campaign) {
  return `---
course: ${item.course}
angle: ${item.angle}
channel: ${item.channel}
campaign: ${campaign}
day: ${item.day}
utm_content: ${item.course}-${item.angle}
status: stub
---

# Day ${item.day} · ${item.channel} · ${item.name}

**Price (canonical):** ${item.priceDisplay}  
**CTA link:** ${item.link}

## Draft

<!-- Fill via: Use seedqura-blitz — or seedqura-linkedin / seedqura-x for this file -->

_(stub — agent will replace this section)_

## Media brief

- Visual: dark #07110d · accent #22D3A5 · course name + one hook line
- Or: screenshot of GitHub / Colab / FastAPI / Label Studio if deliverable post

## Critique

_(fill when draft is written — average ≥ 8.0)_

## Checklist

- [ ] Price/duration match courses.json
- [ ] Weekends + live (4-week labs)
- [ ] One CTA
- [ ] UTM present (or Forms for fellowship)
- [ ] Anti-slop pass
`;
}

function main() {
  const args = parseArgs(process.argv);
  const campaign = `blitz-${args.month}`;
  const courses = loadCourses();
  if (!courses[args.hero] && args.hero !== "research-fellowship") {
    console.error(`Unknown hero course: ${args.hero}`);
    process.exit(1);
  }

  const dir = path.join(DRAFTS_ROOT, campaign);
  fs.mkdirSync(dir, { recursive: true });

  const plan =
    args.days === 7
      ? schedule7(args.hero, courses, campaign)
      : schedule14(args.hero, courses, campaign);

  const rows = [];
  for (const item of plan) {
    const dayPad = String(item.day).padStart(2, "0");
    const file = `${dayPad}-${item.channel}-${item.course}-${item.angle}.md`;
    const full = path.join(dir, file);
    if (!fs.existsSync(full)) {
      fs.writeFileSync(full, stubBody(item, campaign), "utf8");
      console.log(`  + ${file}`);
    } else {
      console.log(`  = ${file} (exists, skipped)`);
    }
    rows.push(`| ${item.day} | ${item.channel} | \`${file}\` | stub |`);
  }

  const index = `# Blitz INDEX — ${campaign}

Generated: ${new Date().toISOString().slice(0, 10)}  
Hero course: **${args.hero}** · Days: **${args.days}**  
Spend: **₹2,000/mo** — boost winners only ([SPEND-PLAYBOOK](../../SPEND-PLAYBOOK.md))

## How to fill

In Cursor:

\`\`\`
Use seedqura-blitz — fill stubs in docs/marketing/drafts/${campaign}/
\`\`\`

Or per file: open stub → ask seedqura-linkedin / seedqura-x to write the Draft section.

## Schedule

| Day | Channel | File | Status |
|---|---|---|---|
${rows.join("\n")}

## Ship checklist

1. Replace stubs with critiqued copy (score ≥ 8.0)
2. Paste to LinkedIn / X on the day
3. Set \`status: published\` in frontmatter
4. After Day 5: pick best organic post → boost ₹500–750
5. Log results in [METRICS.md](../../METRICS.md)

## Links reminder

| Course | Enroll / apply |
|---|---|
| Labs | https://www.seedqura.com/enroll/{id} |
| Fellowship apply | ${FELLOWSHIP_FORM} |
| Catalog | https://www.seedqura.com/academy |
`;

  fs.writeFileSync(path.join(dir, "INDEX.md"), index, "utf8");
  console.log(`\nBlitz scaffold ready: docs/marketing/drafts/${campaign}/`);
  console.log(`Next: Use seedqura-blitz — fill stubs in that folder`);
}

main();
