// Deal Lantern — filtering and sorting. Pure functions over the deals array,
// so the list view and the counts always agree.

export function discountOf(deal) {
  // Displayed discount, rounded to a whole percent — the badge on every
  // card uses this, so a $35/$69.99 deal still shows "-50%".
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function exactDiscountOf(deal) {
  // Unrounded discount, for the min-discount filter only. Six deals sit
  // at 49.97–49.99% and round up to "-50%" on the badge, but they are not
  // 50% off — the "50% off or more" filter must not include them.
  return (1 - deal.price / deal.was) * 100;
}

export function savingOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

export function applyFilters(deals, state) {
  const query = (state.query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (state.verdict && deal.verdict !== state.verdict) return false;
    if (exactDiscountOf(deal) < (state.minDiscount || 0)) return false;
    if (query) {
      const haystack = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, key) {
  const rows = [...deals];
  switch (key) {
    case "saving":
      return rows.sort((a, b) => savingOf(b) - savingOf(a));
    case "price-asc":
      return rows.sort((a, b) => a.price - b.price);
    case "price-desc":
      return rows.sort((a, b) => b.price - a.price);
    case "verdict":
      return rows.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
          discountOf(b) - discountOf(a),
      );
    case "discount":
    default:
      return rows.sort((a, b) => discountOf(b) - discountOf(a));
  }
}

export function listCategories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function listStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function averageDiscount(deals) {
  if (!deals.length) return 0;
  return Math.round(deals.reduce((sum, d) => sum + discountOf(d), 0) / deals.length);
}
