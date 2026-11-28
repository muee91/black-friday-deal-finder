// Deal Lantern — functional verification (not part of the site).
// Serves repo/app, drives it in Chromium and asserts the finder works:
// search, category, verdict, store, discount, sorting, detail routing,
// price/discount self-consistency in the rendered DOM, and zero outside
// network requests. Exits non-zero on any failure.
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { deals as jsDeals } from "./app/data.js";

const here = dirname(fileURLToPath(import.meta.url));

// 0. data/deals.json is the JS-module deal record and matches app/data.js, the copy the site runs.
// (app/data.js is imported above, so identical text is a valid JS module by construction.)
const recordSrc = readFileSync(join(here, "data/deals.json"), "utf8");
const appSrc = readFileSync(join(here, "app/data.js"), "utf8");
if (recordSrc !== appSrc) {
  console.error("FAIL: data/deals.json differs from app/data.js");
  process.exitCode = 1;
}
console.log(`data/deals.json: JS module, ${jsDeals.length} deals, matches app/data.js`);
const APP_DIR = resolve(here, "app");
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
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
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const outside = [];
page.on("request", (req) => {
  if (!req.url().startsWith(base)) outside.push(req.url());
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const fail = (msg) => {
  console.error("FAIL:", msg);
  process.exitCode = 1;
};
const cardCount = () => page.locator(".card").count();
const statText = () => page.locator("#stats").textContent();

await page.goto(base + "#/", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });

// 1. All 130 deals render; stat strip has 6 stats.
if ((await cardCount()) !== 130) fail(`expected 130 cards, got ${await cardCount()}`);
if ((await page.locator(".stat").count()) !== 6) fail("stat strip should have 6 stats");
const strip = await page.locator("#stat-strip").innerText();
for (const want of ["130", "15", "17", "82%", "$21,933", "Nov 28"]) {
  if (!strip.includes(want)) fail(`stat strip missing ${want}`);
}

// 2. Rendered prices/discounts are self-consistent (spot-check every card).
const cards = await page.locator(".card").all();
let checked = 0;
for (const card of cards) {
  const priceText = (await card.locator(".price").innerText()).replace(/[$,]/g, "");
  const wasText = (await card.locator(".was").innerText()).replace(/[$,]/g, "");
  const badge = await card.locator(".off-badge").innerText();
  const price = parseFloat(priceText);
  const was = parseFloat(wasText);
  const pct = Math.round((1 - price / was) * 100);
  if (!badge.includes(`-${pct}%`)) fail(`badge mismatch: ${badge} vs -${pct}%`);
  const save = Math.round((was - price) * 100) / 100;
  if (!badge.includes(`save $${save.toLocaleString("en-US")}`) && !badge.includes(`save $${save}`)) {
    fail(`save mismatch in badge: ${badge} (expected save $${save})`);
  }
  checked++;
}
console.log(`price/discount/save consistent on ${checked} rendered cards`);

// 3. Search "sony" narrows the list.
await page.fill("#search", "sony");
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
const sony = await cardCount();
if (sony !== 4) fail(`search "sony" gave ${sony} cards (expected 4)`);
console.log(`search "sony": ${sony} cards`);
await page.fill("#search", "");

// 4. Category chip TVs -> 20 deals.
await page.click('[data-category="TVs"]');
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
if ((await cardCount()) !== 20) fail(`TVs category gave ${await cardCount()} cards (expected 20)`);
console.log("category TVs: 20 cards");
await page.click('[data-category=""]');

// 5. Verdict chip Inflated -> 2 deals.
await page.click('[data-verdict="inflated"]');
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
if ((await cardCount()) !== 2) fail(`Inflated verdict gave ${await cardCount()} cards (expected 2)`);
console.log("verdict Inflated: 2 cards");
await page.click('[data-verdict=""]');

// 6. Min discount 50% -> only deals at an exact 50% or more. The filter
// uses the unrounded discount, so the six 49.97–49.99% deals that round
// up to "-50%" on the badge are correctly excluded: 49, not 55.
await page.selectOption("#min-discount", "50");
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
const n50 = await cardCount();
console.log(`discount 50%+: ${n50} cards`);
if (n50 !== 49) fail(`50%+ filter gave ${n50} cards (expected 49)`);
await page.selectOption("#min-discount", "0");

// 7. Sort price low-to-high: first card is the cheapest ($5).
await page.selectOption("#sort", "price-asc");
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
const firstPrice = await page.locator(".card .price").first().innerText();
if (firstPrice !== "$5") fail(`price-asc first card is ${firstPrice} (expected $5)`);
console.log("sort price-asc: first card $5 OK");

// 8. Sort by saving: first card is the biggest saving ($1,700).
await page.selectOption("#sort", "saving");
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
const firstBadge = await page.locator(".card .off-badge").first().innerText();
if (!firstBadge.includes("save $1,700")) fail(`saving sort first badge: ${firstBadge}`);
console.log("sort saving: first card saves $1,700 OK");

// 9. Detail route renders the compare table and source box. Beats Studio
// Pro at Walmart ($99 vs Best Buy $149.99) is the detail hero now: the
// table has 2 rows with a real $50.99 spread, unlike the old AirPods
// shot where every row read "Lowest".
await page.goto(base + "#/deal/beats-studio-pro-walmart", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
if ((await page.locator(".compare tbody tr").count()) !== 2) {
  fail(`compare table has ${await page.locator(".compare tbody tr").count()} rows (expected 2)`);
}
const src = await page.locator(".source-box").innerText();
if (!src.includes("The Shortcut") || !src.includes("11/28/2026")) {
  fail(`source box missing check/source: ${src}`);
}
console.log("detail: compare table 2 rows + source box OK");

// 10. No outside network requests, no page errors.
if (outside.length) fail(`outside requests: ${outside.join(", ")}`);
if (errors.length) fail(`page errors: ${errors.join("; ")}`);
console.log("no outside requests, no page errors");

await browser.close();
server.close();
console.log(process.exitCode ? "VERIFICATION FAILED" : "ALL FUNCTIONAL CHECKS PASSED");
