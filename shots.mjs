// Deal Lantern — screenshot runner.
// Serves repo/app on localhost, opens it in Chromium at desktop and phone
// sizes, and captures 4 real renders into repo/screenshots/. Also records
// every network request the page makes: the site must load nothing from
// outside itself, so any non-local request fails the run.
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, extname, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const APP_DIR = resolve(here, "app");
const SHOT_DIR = resolve(here, "screenshots");
mkdirSync(SHOT_DIR, { recursive: true });

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = join(APP_DIR, path === "/" ? "index.html" : path);
  if (!file.startsWith(APP_DIR) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404);
    res.end("not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch();
const problems = [];

async function shoot({ file, path, width, height, act }) {
  const page = await browser.newPage({ viewport: { width, height } });
  const outside = [];
  page.on("request", (req) => {
    const url = req.url();
    if (!url.startsWith(base)) outside.push(url);
  });
  page.on("pageerror", (err) => problems.push(`${file}: page error: ${err.message}`));
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  if (act) await act(page);
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  const target = join(SHOT_DIR, file);
  await page.screenshot({ path: target, type: "jpeg", quality: 80 });
  const bytes = statSync(target).size;
  console.log(`${file}: ${width}x${height} ${bytes} bytes${outside.length ? ` OUTSIDE REQUESTS: ${outside.join(", ")}` : ""}`);
  if (bytes > 262144) problems.push(`${file}: ${bytes} bytes, over the 256 KiB cap`);
  if (Math.max(width, height) > 1280) problems.push(`${file}: long side over 1280`);
  if (Math.min(width, height) < 360) problems.push(`${file}: short side under 360`);
  if (outside.length) problems.push(`${file}: outside requests: ${outside.join(", ")}`);
  await page.close();
}

// 1. Cover: the default view — All deals, biggest discount first, so the
// first thing a judge sees is the whole board (130 deals, biggest cuts
// on top), not one filtered category.
await shoot({
  file: "1-cover.jpg",
  path: "#/",
  width: 1280,
  height: 800,
});

// 2. The new-low view: every new low on one screen, so the second shot
// proves the 15 new lows instead of repeating the full list.
await shoot({
  file: "2-full.jpg",
  path: "#/",
  width: 1280,
  height: 800,
  act: async (page) => {
    await page.click('[data-verdict="new-low"]');
  },
});

// 3. Deal detail with a real cross-store spread, scrolled to the card so
// the compare table and source box are visible. Beats Studio Pro at
// Walmart: $99 vs Best Buy $149.99 — a $50.99 spread on the same pair,
// and the trap-watch headline (Best Buy's "57% off" is $51 more than
// Walmart). LG C6 was the first idea, but its only alsoAt is Amazon at
// the identical $1,399.99, so its table would read "Lowest" on every row
// — the same flaw as the AirPods shot — and the Walmart $1,349 price
// could not be verified cleanly, so it stays out.
await shoot({
  file: "3-deal.jpg",
  path: "#/deal/beats-studio-pro-walmart",
  width: 1280,
  height: 800,
  act: async (page) => {
    await page.evaluate(() => document.querySelector(".detail").scrollIntoView());
  },
});

// 4. Phone layout, TVs category selected, scrolled to the deals so the
// single-column cards are visible (the header and stat strip are on the
// cover shot; this one proves the phone layout of the cards themselves).
await shoot({
  file: "4-phone.jpg",
  path: "#/",
  width: 390,
  height: 844,
  act: async (page) => {
    await page.click('[data-category="TVs"]');
    await page.evaluate(() => document.querySelector(".trap-watch").scrollIntoView());
  },
});

await browser.close();
server.close();

if (problems.length) {
  console.error("PROBLEMS:\n" + problems.map((p) => " - " + p).join("\n"));
  process.exit(1);
}
console.log("All 4 screenshots OK.");
