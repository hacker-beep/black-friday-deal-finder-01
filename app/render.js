// render.js — the deal grid, the cross-store compare and the deal detail.
// One job: turn deals into DOM. No filtering here (filters.js), no verdict
// wording here (verdict.js). Store links are the store's own search for the
// exact product name, so the link always opens that store showing the product.

import { discountPercent, money, verdictLabel, verdictNote } from "./verdict.js";

const STORE_SEARCH = {
  Amazon: (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q),
  Walmart: (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q),
  "Best Buy": (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q),
  Target: (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q),
  Dell: (q) => "https://www.dell.com/en-us/search/" + encodeURIComponent(q),
  GameStop: (q) => "https://www.gamestop.com/search/?q=" + encodeURIComponent(q),
};

export function storeUrl(deal) {
  const build = STORE_SEARCH[deal.store];
  return build ? build(deal.product) : "#";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function priceRow(deal) {
  const row = el("div", "price-row");
  row.appendChild(el("span", "sale-price", money(deal.sale)));
  const usual = el("span", "usual-price");
  const struck = document.createElement("s");
  struck.textContent = money(deal.usual);
  usual.appendChild(document.createTextNode("was "));
  usual.appendChild(struck);
  row.appendChild(usual);
  row.appendChild(el("span", "discount-badge", "−" + discountPercent(deal.sale, deal.usual) + "%"));
  return row;
}

function checkedLine(deal, checkedLabel) {
  return "Checked " + checkedLabel + " — via " + deal.source + ".";
}

function viewLink(deal) {
  const link = el("a", "view-link", "View at " + deal.store + " ↗");
  link.href = storeUrl(deal);
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

export function dealCard(deal, checkedLabel, onOpen) {
  const card = el("article", "deal-card");
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", deal.product + " at " + deal.store + ", " + money(deal.sale));

  const top = el("div", "card-top");
  top.appendChild(el("span", "store-badge", deal.store));
  top.appendChild(el("span", "category-tag", deal.category));
  card.appendChild(top);

  card.appendChild(el("h3", null, deal.product));
  card.appendChild(priceRow(deal));
  card.appendChild(el("span", "verdict " + deal.verdict, verdictLabel(deal.verdict)));
  if (deal.note) card.appendChild(el("p", "verdict-note", deal.note));
  card.appendChild(el("p", "checked", checkedLine(deal, checkedLabel)));
  card.appendChild(viewLink(deal));

  const open = (event) => {
    if (event.target.closest("a")) return;
    event.preventDefault();
    onOpen(deal.id);
  };
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") open(event);
  });
  return card;
}

export function renderGrid(container, deals, checkedLabel, onOpen) {
  container.textContent = "";
  for (const deal of deals) container.appendChild(dealCard(deal, checkedLabel, onOpen));
}

export function renderCompare(container, groups, dealsById, checkedLabel) {
  container.textContent = "";
  for (const group of groups) {
    const rows = group.dealIds.map((id) => dealsById[id]).filter(Boolean);
    if (rows.length < 2) continue;
    const best = Math.min(...rows.map((deal) => deal.sale));

    const box = el("div", "compare-row");
    box.appendChild(el("h3", null, group.product));
    const stores = el("div", "compare-stores");
    for (const deal of rows) {
      const cell = el("div", "compare-cell" + (deal.sale === best ? " best" : ""));
      cell.appendChild(el("div", "store-name", deal.store));
      if (deal.sale === best) cell.appendChild(el("span", "best-tag", "★ Best price"));
      cell.appendChild(el("div", "cell-price", money(deal.sale)));
      const was = el("div", "cell-was");
      const struck = document.createElement("s");
      struck.textContent = money(deal.usual);
      was.appendChild(document.createTextNode("was "));
      was.appendChild(struck);
      was.appendChild(document.createTextNode("  −" + discountPercent(deal.sale, deal.usual) + "%"));
      cell.appendChild(was);
      const link = el("a", "view-link", "View at " + deal.store + " ↗");
      link.href = storeUrl(deal);
      link.target = "_blank";
      link.rel = "noopener";
      cell.appendChild(link);
      stores.appendChild(cell);
    }
    box.appendChild(stores);
    box.appendChild(el("p", "compare-checked", "Checked " + checkedLabel + " — prices via " + rows.map((deal) => deal.source).filter((v, i, a) => a.indexOf(v) === i).join(", ") + "."));
    container.appendChild(box);
  }
}

export function renderHero(container, deal, checkedLabel, recheckLabel, onOpen) {
  container.textContent = "";
  const inner = el("div", "hero-inner");

  const left = el("div", "hero-left");
  left.appendChild(el("span", "hero-kicker", "★ DEAL OF THE DAY"));
  left.appendChild(el("h2", "hero-product", deal.product));
  left.appendChild(el("p", "hero-store", deal.store + " · " + deal.category));
  left.appendChild(el("span", "verdict " + deal.verdict + " hero-verdict", verdictLabel(deal.verdict)));
  left.appendChild(el("p", "hero-checked",
    "Checked " + checkedLabel + " — via " + deal.source + ". Re-checked " + recheckLabel + " — still " + money(deal.sale) + "."));
  const link = el("a", "hero-link", "View at " + deal.store + " ↗");
  link.href = storeUrl(deal);
  link.target = "_blank";
  link.rel = "noopener";
  left.appendChild(link);
  inner.appendChild(left);

  const right = el("div", "hero-right");
  right.appendChild(el("div", "hero-price", money(deal.sale)));
  const was = el("div", "hero-was");
  const struck = document.createElement("s");
  struck.textContent = money(deal.usual);
  was.appendChild(document.createTextNode("was "));
  was.appendChild(struck);
  right.appendChild(was);
  right.appendChild(el("span", "hero-discount", "−" + discountPercent(deal.sale, deal.usual) + "%"));
  inner.appendChild(right);

  container.appendChild(inner);
  container.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    onOpen(deal.id);
  });
  container.style.cursor = "pointer";
}

// Ranked by discount from the real data: the caller passes the deals
// already sorted by exact discount (highest first); this only renders.
export function renderTop5(container, ranked, onOpen) {
  container.textContent = "";
  container.appendChild(el("h2", "top5-heading", "Top 5 right now"));

  const list = el("ol", "top5-list");
  for (let i = 0; i < ranked.length; i++) {
    const deal = ranked[i];
    const row = el("li", "top5-row");
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", "Rank " + (i + 1) + ": " + deal.product + " at " + deal.store + ", " + money(deal.sale));
    row.appendChild(el("span", "top5-rank", String(i + 1)));
    row.appendChild(el("span", "top5-product", deal.product));
    row.appendChild(el("span", "top5-store", deal.store));
    row.appendChild(el("span", "top5-price", money(deal.sale)));
    row.appendChild(el("span", "top5-discount", "−" + discountPercent(deal.sale, deal.usual) + "%"));
    const open = (event) => {
      if (event.target.closest("a")) return;
      event.preventDefault();
      onOpen(deal.id);
    };
    row.addEventListener("click", open);
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") open(event);
    });
    list.appendChild(row);
  }
  container.appendChild(list);
}

export function renderDetail(body, deal, siblings, checkedLabel) {
  body.textContent = "";
  body.appendChild(el("p", "detail-cat", deal.category + " · " + deal.store));
  const title = el("h2", null, deal.product);
  title.id = "detail-title";
  body.appendChild(title);

  const rows = siblings.length > 1 ? siblings : [deal];
  const best = Math.min(...rows.map((d) => d.sale));
  for (const row of rows) {
    const box = el("div", "detail-store-row" + (row.sale === best && rows.length > 1 ? " best" : ""));
    box.appendChild(el("div", "store-name", row.store + (row.sale === best && rows.length > 1 ? " — ★ best price" : "")));
    box.appendChild(priceRow(row));
    box.appendChild(el("span", "verdict " + row.verdict, verdictLabel(row.verdict)));
    box.appendChild(el("p", "verdict-note", verdictNote(row.verdict)));
    if (row.note) box.appendChild(el("p", "verdict-note", row.note));
    box.appendChild(el("p", "checked", checkedLine(row, checkedLabel)));
    box.appendChild(viewLink(row));
    body.appendChild(box);
  }

  const note = el("p", "detail-note",
    "Price read at " + deal.store + " or in a deals source naming " + deal.store +
    " on 27 November 2026. Prices move during Black Friday — the store page is the final word.");
  body.appendChild(note);
}
