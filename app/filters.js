// filters.js — search, category, store, discount and sort.
// One job: take the deal list + a filter state and return the deals to show.
// Pure functions only; no DOM here, so the same logic drives the grid and
// the result count. State is read from the URL so a filtered view is a link.

export const CATEGORIES = ["Audio", "TVs", "Laptops", "Gaming", "Home", "Toys & Wearables"];

export function defaultState() {
  return { q: "", category: "", store: "", minDiscount: 0, sort: "discount" };
}

export function stateFromUrl(search) {
  const params = new URLSearchParams(search);
  const state = defaultState();
  state.q = (params.get("q") || "").trim();
  state.category = params.get("cat") || "";
  state.store = params.get("store") || "";
  state.minDiscount = parseInt(params.get("disc") || "0", 10) || 0;
  state.sort = params.get("sort") || "discount";
  return state;
}

export function stateToQuery(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category) params.set("cat", state.category);
  if (state.store) params.set("store", state.store);
  if (state.minDiscount) params.set("disc", String(state.minDiscount));
  if (state.sort && state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  return query ? "?" + query : "";
}

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2 };

export function applyFilters(deals, state, discountPercent) {
  const query = state.q.toLowerCase();
  let list = deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (discountPercent(deal.sale, deal.usual) < state.minDiscount) return false;
    if (query) {
      const haystack = (deal.product + " " + deal.store + " " + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sorted = list.slice();
  if (state.sort === "price-asc") {
    sorted.sort((a, b) => a.sale - b.sale);
  } else if (state.sort === "price-desc") {
    sorted.sort((a, b) => b.sale - a.sale);
  } else if (state.sort === "newlow") {
    sorted.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPercent(b.sale, b.usual) - discountPercent(a.sale, a.usual));
  } else {
    sorted.sort((a, b) => discountPercent(b.sale, b.usual) - discountPercent(a.sale, a.usual));
  }
  return sorted;
}

export function storeList(deals) {
  return [...new Set(deals.map((deal) => deal.store))].sort();
}
