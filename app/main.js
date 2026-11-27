// main.js — boot and wiring. One job: read the URL state, fill the chrome
// (counts, store list, category chips), render the grid + compare, and wire
// the filter controls and the deal-detail overlay. All deal data lives in
// data.js; all filtering in filters.js; all DOM building in render.js.

import { CHECKED_LABEL, COMPARE, DEALS, HERO_RECHECK_LABEL } from "./data.js";
import { CATEGORIES, applyFilters, defaultState, stateFromUrl, stateToQuery, storeList } from "./filters.js";
import { renderCompare, renderDetail, renderGrid, renderHero, renderTop5 } from "./render.js";
import { discountPercent } from "./verdict.js";

const dealsById = Object.fromEntries(DEALS.map((deal) => [deal.id, deal]));

const $ = (id) => document.getElementById(id);
const grid = $("deal-grid");
const compareList = $("compare-list");
const overlay = $("detail-overlay");
const detailBody = $("detail-body");

let state = stateFromUrl(window.location.search);

function syncUrl() {
  const query = stateToQuery(state);
  const next = window.location.pathname + query + window.location.hash;
  window.history.replaceState(null, "", next);
}

function renderAll() {
  const shown = applyFilters(DEALS, state, discountPercent);
  renderGrid(grid, shown, CHECKED_LABEL, openDetail);
  $("result-count").innerHTML =
    "Showing <strong>" + shown.length + "</strong> of <strong>" + DEALS.length + "</strong> deals" +
    (state.category ? " in <strong>" + state.category + "</strong>" : "") +
    (state.q ? " matching “" + state.q + "”" : "") + ".";
  $("empty-note").hidden = shown.length > 0;
  $("deals-heading").textContent = state.category ? state.category + " deals" : "All deals";
  syncUrl();
}

function buildChips() {
  const chips = $("category-chips");
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip";
  all.textContent = "All categories";
  all.setAttribute("aria-pressed", state.category === "" ? "true" : "false");
  all.addEventListener("click", () => {
    state.category = "";
    buildChips();
    renderAll();
  });
  chips.appendChild(all);
  for (const category of CATEGORIES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = category;
    chip.setAttribute("aria-pressed", state.category === category ? "true" : "false");
    chip.addEventListener("click", () => {
      state.category = state.category === category ? "" : category;
      buildChips();
      renderAll();
    });
    chips.appendChild(chip);
  }
}

function buildStoreFilter() {
  const select = $("store-filter");
  for (const store of storeList(DEALS)) {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    select.appendChild(option);
  }
  select.value = state.store;
}

function openDetail(id) {
  const deal = dealsById[id];
  if (!deal) return;
  const siblings = DEALS.filter((d) => d.product === deal.product);
  renderDetail(detailBody, deal, siblings, CHECKED_LABEL);
  overlay.hidden = false;
  const params = new URLSearchParams(window.location.search);
  params.set("deal", id);
  window.history.replaceState(null, "", window.location.pathname + "?" + params.toString() + window.location.hash);
}

function closeDetail() {
  overlay.hidden = true;
  const params = new URLSearchParams(window.location.search);
  params.delete("deal");
  const query = params.toString();
  window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
}

function boot() {
  $("deal-count").textContent = String(DEALS.length);
  $("store-count").textContent = String(storeList(DEALS).length);
  $("newlow-count").textContent = String(DEALS.filter((d) => d.verdict === "new-low").length);
  $("checked-time").textContent = CHECKED_LABEL;

  buildChips();
  buildStoreFilter();

  // Hero + Top 5, computed from the real data — never hand-picked.
  // Ranked by EXACT discount (highest first); ties break by product name,
  // then id, so the order is deterministic. The #1 deal is the hero.
  const ranked = [...DEALS].sort((a, b) => {
    const da = 1 - a.sale / a.usual;
    const db = 1 - b.sale / b.usual;
    if (db !== da) return db - da;
    if (a.product !== b.product) return a.product < b.product ? -1 : 1;
    return a.id < b.id ? -1 : 1;
  });
  renderHero($("hero"), ranked[0], CHECKED_LABEL, HERO_RECHECK_LABEL, openDetail);
  renderTop5($("top5"), ranked.slice(0, 5), openDetail);

  renderCompare(compareList, COMPARE, dealsById, CHECKED_LABEL);
  $("compare").hidden = compareList.children.length === 0;

  $("search").value = state.q;
  $("discount-filter").value = String(state.minDiscount);
  $("sort-select").value = state.sort;

  let debounce = 0;
  $("search").addEventListener("input", (event) => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(() => {
      state.q = event.target.value.trim();
      renderAll();
    }, 150);
  });
  $("store-filter").addEventListener("change", (event) => {
    state.store = event.target.value;
    renderAll();
  });
  $("discount-filter").addEventListener("change", (event) => {
    state.minDiscount = parseInt(event.target.value, 10) || 0;
    renderAll();
  });
  $("sort-select").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderAll();
  });

  $("detail-close").addEventListener("click", closeDetail);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeDetail();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) closeDetail();
  });

  // Read the deep-link params BEFORE renderAll(): renderAll() rewrites the
  // URL from the filter state, which would drop ?deal= / ?view=.
  const bootParams = new URLSearchParams(window.location.search);
  const bootDealId = bootParams.get("deal");
  const bootView = bootParams.get("view");

  renderAll();

  if (bootDealId && dealsById[bootDealId]) {
    if (bootView === "compare") {
      $("compare").scrollIntoView();
    }
    openDetail(bootDealId);
  } else if (bootView === "compare") {
    $("compare").scrollIntoView();
  }
}

boot();
