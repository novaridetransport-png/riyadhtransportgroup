/**
 * Opens every page in the sitemap, plus the booking page, at phone, tablet and desktop widths,
 * and reports script errors and sideways scrolling.
 *   BASE_URL=http://localhost:3311 npm run check:browser
 * Uses the installed Google Chrome (set CHROME_PATH to override).
 */
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]+)<\/loc>/g)].map((m) => m[1]).concat("/book-transport/");
const browser = await chromium.launch({ executablePath: chrome });
let views = 0;
const problems = [];
for (const width of [375, 768, 1280]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.on("pageerror", (e) => problems.push(`${width}px ${page.url()} script error: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") problems.push(`${width}px ${page.url()} console: ${m.text().slice(0, 160)}`); });
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: "load" });
    await page.waitForTimeout(200);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) problems.push(`${width}px ${path} scrolls sideways by ${overflow}px`);
    views++;
  }
  await page.close();
}
await browser.close();
problems.forEach((p) => console.error("ERROR " + p));
console.log(`${views} page views, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
