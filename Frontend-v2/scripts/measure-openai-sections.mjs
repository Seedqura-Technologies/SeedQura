/**
 * Best-effort Playwright measure of openai.com CGR page sections.
 * Writes JSON under public/media/_layout-scrape/ when the page loads.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("public/media/_layout-scrape");
fs.mkdirSync(OUT, { recursive: true });

const url = "https://openai.com/index/chip-ganassi-racing/";

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  colorScheme: "dark",
  userAgent:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
});
const page = await context.newPage();

try {
  const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  console.log("status", res?.status());
  await page.waitForTimeout(4000);

  const bodyText = await page.locator("body").innerText().catch(() => "");
  if (/couldn.?t load|Access Denied|Just a moment/i.test(bodyText) || bodyText.trim().length < 200) {
    console.log("PAGE_BLOCKED_OR_EMPTY", bodyText.slice(0, 200));
    await page.screenshot({ path: path.join(OUT, "blocked.png"), fullPage: false });
    process.exitCode = 2;
  } else {
    // Click Series / Technology / Team pills if present to reveal tab content
    for (const label of ["Series", "Technology", "Team"]) {
      const pill = page.getByRole("link", { name: label }).first();
      if (await pill.count()) {
        await pill.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(800);
      }
    }

    const data = await page.evaluate(() => {
      const vw = window.innerWidth;
      const imgs = [...document.querySelectorAll("img")]
        .map((img, idx) => {
          const r = img.getBoundingClientRect();
          if (r.width < 40 || r.height < 40) return null;
          return {
            idx,
            alt: (img.alt || "").slice(0, 80),
            x: Math.round(r.x),
            y: Math.round(r.y + window.scrollY),
            w: Math.round(r.width),
            h: Math.round(r.height),
            aspect: +(r.width / r.height).toFixed(3),
            leftPct: +((r.x / vw) * 100).toFixed(2),
            topDoc: Math.round(r.y + window.scrollY),
            radius: getComputedStyle(img).borderRadius,
          };
        })
        .filter(Boolean);

      const rounded = [...document.querySelectorAll("*")]
        .map((el) => {
          const cs = getComputedStyle(el);
          const br = cs.borderRadius;
          if (!br || br === "0px") return null;
          const r = el.getBoundingClientRect();
          if (r.width < 180 || r.height < 180) return null;
          const maxR = Math.max(...br.split(" ").map((v) => parseFloat(v) || 0));
          if (maxR < 16) return null;
          return {
            tag: el.tagName,
            br,
            w: Math.round(r.width),
            h: Math.round(r.height),
            aspect: +(r.width / r.height).toFixed(3),
            leftPct: +((r.x / vw) * 100).toFixed(2),
          };
        })
        .filter(Boolean)
        .slice(0, 40);

      return {
        vw,
        scrollHeight: document.documentElement.scrollHeight,
        h2: [...document.querySelectorAll("h1,h2,h3")].map((el) => el.textContent?.trim()).filter(Boolean),
        imgCount: imgs.length,
        imgs: imgs.slice(0, 80),
        rounded,
      };
    });

    fs.writeFileSync(path.join(OUT, "sections-live-1440.json"), JSON.stringify(data, null, 2));
    await page.screenshot({ path: path.join(OUT, "live-full.png"), fullPage: true });
    console.log("wrote sections-live-1440.json", data.imgCount, "imgs", data.rounded.length, "rounded");
  }
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await browser.close();
}
