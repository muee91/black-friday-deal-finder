// Deal Lantern — wiring: state, filters, search, sorting and hash routing.
// The list view is #/ and each deal has its own page at #/deal/<id>.
// window.__shotReady flips to true once a render has landed, so a
// screenshot script knows when the page is ready to capture.

import { deals, VERDICTS } from "./data.js";
import { applyFilters, sortDeals, listCategories, listStores, averageDiscount } from "./filters.js";
import { dealList, dealDetail, missingDeal, statStrip } from "./views.js";

const app = document.getElementById("app");
const stats = document.getElementById("stats");
const statStripEl = document.getElementById("stat-strip");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const storeSelect = document.getElementById("store");
const minDiscountSelect = document.getElementById("min-discount");
const categoryRow = document.getElementById("categories");
const verdictRow = document.getElementById("verdicts");
const clearButton = document.getElementById("clear-filters");

const state = {
  query: "",
  category: "",
  store: "",
  minDiscount: 0,
  verdict: "",
  sort: "discount",
};

function countBy(field, value) {
  return deals.filter((d) => d[field] === value).length;
}

function buildCategoryChips() {
  const names = ["", ...listCategories(deals)];
  categoryRow.innerHTML =
    `<span class="chip-row-label">Category</span>` +
    names
      .map(
        (name) =>
          `<button type="button" class="chip" data-category="${name}" aria-pressed="${state.category === name}">${name || "All"} <span class="count">${name ? countBy("category", name) : deals.length}</span></button>`,
      )
      .join("");
}

function buildVerdictChips() {
  const names = ["", ...Object.keys(VERDICTS)];
  verdictRow.innerHTML =
    `<span class="chip-row-label">Verdict</span>` +
    names
      .map(
        (name) =>
          `<button type="button" class="chip" data-verdict="${name}" aria-pressed="${state.verdict === name}">${name ? VERDICTS[name].label : "All"} <span class="count">${name ? countBy("verdict", name) : deals.length}</span></button>`,
      )
      .join("");
}

function buildStoreOptions() {
  for (const name of listStores(deals)) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    storeSelect.appendChild(option);
  }
}

function renderStats(shown) {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  stats.innerHTML =
    `<strong>${shown.length}</strong> of <strong>${deals.length}</strong> deals shown &middot; ` +
    `average cut <strong>${averageDiscount(deals)}%</strong> &middot; ` +
    `<strong>${newLows}</strong> new lows &middot; prices checked Nov 28, 2026`;
}

function renderList() {
  window.__shotReady = false;
  document.title = `Deal Lantern — ${deals.length} Black Friday deals, checked by hand`;
  const shown = sortDeals(applyFilters(deals, state), state.sort);
  app.innerHTML = dealList(shown);
  renderStats(shown);
  window.__shotReady = true;
}

function renderDetail(id) {
  window.__shotReady = false;
  const found = deals.find((d) => d.id === id);
  document.title = `${found ? found.title : "Not found"} — Deal Lantern`;
  app.innerHTML = found ? dealDetail(found) : missingDeal();
  window.__shotReady = true;
}

function render() {
  const match = location.hash.match(/^#\/deal\/([^/?#]+)/);
  if (match) {
    renderDetail(decodeURIComponent(match[1]));
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
}

function readControls() {
  state.query = searchInput.value;
  state.sort = sortSelect.value;
  state.store = storeSelect.value;
  state.minDiscount = Number(minDiscountSelect.value);
}

function clearFilters() {
  state.query = "";
  state.category = "";
  state.store = "";
  state.minDiscount = 0;
  state.verdict = "";
  state.sort = "discount";
  searchInput.value = "";
  sortSelect.value = "discount";
  storeSelect.value = "";
  minDiscountSelect.value = "0";
  buildCategoryChips();
  buildVerdictChips();
  renderList();
}

categoryRow.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-category]");
  if (!chip) return;
  state.category = chip.dataset.category;
  buildCategoryChips();
  renderList();
});
verdictRow.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-verdict]");
  if (!chip) return;
  state.verdict = chip.dataset.verdict;
  buildVerdictChips();
  renderList();
});
searchInput.addEventListener("input", () => {
  readControls();
  renderList();
});
sortSelect.addEventListener("change", () => {
  readControls();
  renderList();
});
storeSelect.addEventListener("change", () => {
  readControls();
  renderList();
});
minDiscountSelect.addEventListener("change", () => {
  readControls();
  renderList();
});
clearButton.addEventListener("click", clearFilters);
window.addEventListener("hashchange", render);

statStripEl.innerHTML = statStrip(deals);
buildCategoryChips();
buildVerdictChips();
buildStoreOptions();
render();
