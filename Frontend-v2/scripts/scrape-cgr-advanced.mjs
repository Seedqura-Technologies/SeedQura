/**
 * Advanced CGR layout scrape — headed Chromium, long waits, section scroll.
 * Writes metrics + screenshots under public/media/_layout-scrape/
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("public/media/_layout-scrape");
fs.mkdirSync(OUT, { recursive: true });

const url = "https://openai.com/index/chip-ganassi-racing/";

const browser = await chromium.launch({
  headless: false,
  args: ["--disable-blink-features=AutomationControlled"],
});

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  colorScheme: "dark",
  locale: "en-US",
  userAgent:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  extraHTTPHeaders: {
    "Accept-Language": "en-US,en;q=0.9",
  },
});

await context.addInitScript(() => {
  Object.defineProperty(navigator, "webdriver", { get: () => undefined });
});

const page = await context.newPage();

try {
  console.log("navigating…");
  const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  console.log("status", res?.status());

  // Cloudflare / soft challenges
  for (let i = 0; i < 12; i++) {
    const t = await page.locator("body").innerText().catch(() => "");
    if (/chip ganassi|R&D: The series|Driven by data|The core team/i.test(t)) {
      console.log("content ready at attempt", i);
      break;
    }
    if (/couldn.?t load|Just a moment|Verify you are human/i.test(t)) {
      console.log("challenge/empty, waiting…", i, t.slice(0, 80).replace(/\n/g, " "));
    }
    await page.waitForTimeout(2500);
    if (i === 4) await page.reload({ waitUntil: "domcontentloaded" }).catch(() => {});
  }

  await page.waitForTimeout(3000);
  const bodyText = await page.locator("body").innerText().catch(() => "");
  fs.writeFileSync(path.join(OUT, "body-snippet.txt"), bodyText.slice(0, 4000));

  if (!/chip ganassi|R&D|Driven by data/i.test(bodyText)) {
    console.log("STILL_BLOCKED");
    await page.screenshot({ path: path.join(OUT, "blocked-advanced.png"), fullPage: false });
    process.exitCode = 2;
  } else {
    // Scroll through page to force lazy media
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(400);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000);

    // Click section pills
    for (const label of ["Overview", "Series", "Technology", "Team"]) {
      const pill = page.locator(`a:has-text("${label}"), button:has-text("${label}")`).first();
      if (await pill.count()) {
        await pill.click({ timeout: 3000 }).catch(() => {});
        await page.waitForTimeout(1200);
        await page.screenshot({
          path: path.join(OUT, `section-${label.toLowerCase()}.png`),
          fullPage: false,
        });
      }
    }

    const data = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const rectOf = (el) => {
        const r = el.getBoundingClientRect();
        return {
          x: +r.x.toFixed(1),
          y: +(r.y + window.scrollY).toFixed(1),
          w: +r.width.toFixed(1),
          h: +r.height.toFixed(1),
          leftPct: +((r.x / vw) * 100).toFixed(2),
          topPctView: +((r.y / vh) * 100).toFixed(2),
          aspect: r.height ? +(r.width / r.height).toFixed(3) : null,
        };
      };

      const imgs = [...document.querySelectorAll("img, video")]
        .map((el, idx) => {
          const r = el.getBoundingClientRect();
          if (r.width < 48 || r.height < 48) return null;
          const cs = getComputedStyle(el);
          return {
            idx,
            tag: el.tagName,
            alt: (el.getAttribute("alt") || "").slice(0, 100),
            src: (el.currentSrc || el.getAttribute("src") || "").slice(0, 160),
            ...rectOf(el),
            radius: cs.borderRadius,
            objectFit: cs.objectFit,
            z: cs.zIndex,
          };
        })
        .filter(Boolean);

      const headings = [...document.querySelectorAll("h1,h2,h3")].map((el) => ({
        tag: el.tagName,
        text: (el.textContent || "").trim().slice(0, 120),
        ...rectOf(el),
      }));

      const quotes = [...document.querySelectorAll("blockquote, q, p")].filter((el) =>
        /[“"]/.test(el.textContent || "")
      ).slice(0, 8).map((el) => ({
        text: (el.textContent || "").trim().slice(0, 180),
        ...rectOf(el),
      }));

      // Absolute / overlapping candidates
      const abs = [...document.querySelectorAll("*")]
        .filter((el) => {
          const cs = getComputedStyle(el);
          return cs.position === "absolute" || cs.position === "sticky" || cs.position === "fixed";
        })
        .map((el) => {
          const r = el.getBoundingClientRect();
          if (r.width < 80 || r.height < 80) return null;
          return {
            tag: el.tagName,
            cls: (el.className || "").toString().slice(0, 120),
            pos: getComputedStyle(el).position,
            z: getComputedStyle(el).zIndex,
            ...rectOf(el),
          };
        })
        .filter(Boolean)
        .slice(0, 120);

      const rounded = [...document.querySelectorAll("*")]
        .map((el) => {
          const br = getComputedStyle(el).borderRadius;
          if (!br || br === "0px") return null;
          const maxR = Math.max(...br.split(" ").map((v) => parseFloat(v) || 0));
          if (maxR < 12) return null;
          const r = el.getBoundingClientRect();
          if (r.width < 160 || r.height < 160) return null;
          return { br, maxR, ...rectOf(el), cls: (el.className || "").toString().slice(0, 80) };
        })
        .filter(Boolean)
        .slice(0, 50);

      const pills = [...document.querySelectorAll("a,button")]
        .filter((el) => /Overview|Series|Technology|Team/i.test(el.textContent || ""))
        .map((el) => ({ text: (el.textContent || "").trim(), ...rectOf(el) }));

      return {
        vw,
        vh,
        scrollHeight: document.documentElement.scrollHeight,
        title: document.title,
        headings,
        pills,
        imgCount: imgs.length,
        imgs,
        quotes,
        absCount: abs.length,
        absSample: abs.slice(0, 60),
        rounded,
        sectionIds: [...document.querySelectorAll("[id]")].map((el) => el.id).filter(Boolean).slice(0, 80),
      };
    });

    fs.writeFileSync(path.join(OUT, "advanced-1440.json"), JSON.stringify(data, null, 2));
    await page.screenshot({ path: path.join(OUT, "advanced-full.png"), fullPage: true });
    console.log(
      "OK",
      data.imgCount,
      "media",
      data.headings.length,
      "headings",
      data.scrollHeight,
      "px"
    );
  }
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await browser.close();
}
