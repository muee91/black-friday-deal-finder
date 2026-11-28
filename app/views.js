// Deal Lantern — HTML for the stat strip, the list, the cards and the detail view.
// All prices are rendered from the deal data; the discount is recomputed
// from the two prices so the card can never show a mismatched figure.

import { discountOf, savingOf } from "./filters.js";
import { VERDICTS } from "./data.js";

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function checkedLine(deal) {
  const date = new Date(deal.checked).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const time = new Date(deal.checked).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
  const shortSource = deal.source.split(",")[0];
  return `Checked ${date}, ${time} UTC &middot; via ${escapeHtml(shortSource)}`;
}

function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}">${v.label}</span>`;
}

function alsoAtLine(deal) {
  if (!deal.alsoAt || !deal.alsoAt.length) return "";
  const parts = deal.alsoAt.map((o) => `${escapeHtml(o.store)} ${money(o.price)}`).join(" &middot; ");
  return `<p class="also-at">Also at: <strong>${parts}</strong></p>`;
}

export function statStrip(deals) {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const crossTitles = new Set(
    deals.filter((d) => d.alsoAt && d.alsoAt.length).map((d) => d.title),
  ).size;
  const maxCut = Math.max(...deals.map((d) => discountOf(d)));
  const totalSaving = deals.reduce((sum, d) => sum + savingOf(d), 0);
  const lastDate = new Date(Math.max(...deals.map((d) => new Date(d.checked).getTime())));
  const lastLabel = lastDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const stats = [
    [deals.length, "deals checked", ""],
    [newLows, "new lows", "amber"],
    [crossTitles, "cross-store compares", ""],
    [`${maxCut}%`, "biggest cut", "amber"],
    [money(Math.round(totalSaving)), "total savings", ""],
    [lastLabel, "last checked", ""],
  ];
  return stats
    .map(
      ([num, label, cls]) =>
        `<div class="stat"><span class="stat-num${cls ? " " + cls : ""}">${num}</span><span class="stat-label">${label}</span></div>`,
    )
    .join("");
}

export function dealCard(deal) {
  return `<li class="card">
    <div class="card-top"><span class="store-tag">${escapeHtml(deal.store)}</span><span>${escapeHtml(deal.category)}</span></div>
    <h2><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h2>
    <div class="price-row"><span class="price">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off-badge">-${discountOf(deal)}% &middot; save ${money(savingOf(deal))}</span></div>
    <p class="checked">${checkedLine(deal)}</p>
    ${verdictBadge(deal)}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    ${alsoAtLine(deal)}
    <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </li>`;
}

export function dealList(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>`;
  }
  return `<ul class="deals">${deals.map(dealCard).join("")}</ul>`;
}

function compareTable(deal) {
  const rows = [{ store: deal.store, price: deal.price }, ...(deal.alsoAt || [])]
    .slice()
    .sort((a, b) => a.price - b.price);
  const best = rows[0].price;
  const body = rows
    .map(
      (r) =>
        `<tr${r.price === best ? ' class="best"' : ""}><td>${escapeHtml(r.store)}</td><td>${money(r.price)}</td><td>${r.price === best ? "Lowest" : "+" + money(Math.round((r.price - best) * 100) / 100)}</td></tr>`,
    )
    .join("");
  return `<table class="compare">
    <thead><tr><th>Store</th><th>Price</th><th>vs lowest</th></tr></thead>
    <tbody>${body}</tbody>
  </table>`;
}

export function dealDetail(deal) {
  return `<div class="detail"><a class="back-link" href="#/">&larr; All deals</a>
  <article class="card">
    <div class="card-top"><span class="store-tag">${escapeHtml(deal.store)}</span><span>${escapeHtml(deal.category)}</span></div>
    <h1>${escapeHtml(deal.title)}</h1>
    <div class="price-row"><span class="price">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off-badge">-${discountOf(deal)}% &middot; save ${money(savingOf(deal))}</span></div>
    ${verdictBadge(deal)}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <h2>Same product, other stores</h2>
    ${deal.alsoAt && deal.alsoAt.length ? compareTable(deal) : "<p>This is the only store we checked for this product.</p>"}
    <div class="source-box">
      <p><strong>Checked:</strong> ${new Date(deal.checked).toLocaleString("en-US", { timeZone: "UTC" })} (UTC)</p>
      <p><strong>Source:</strong> ${escapeHtml(deal.source)}</p>
      <p><strong>Usual price:</strong> ${money(deal.was)} — the price the store showed as its regular price when we checked.</p>
    </div>
    <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </article></div>`;
}

export function missingDeal() {
  return `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a>.</p>`;
}
