// verdict.js — the honest "is it really a deal" signal.
// One job: turn a deal's verdict tier into the badge a shopper reads.
// Tiers are set per deal in data.js from the evidence (lowest-ever reports,
// size of the cut, inflated "was" prices). The badges are shopper advice,
// worded for shoppers.

export const VERDICTS = {
  "new-low": { label: "★ NEW LOW", note: "Lowest price ever reported for this product." },
  strong: { label: "✓ STRONG DEAL", note: "A big cut, or within a few dollars of the lowest ever." },
  routine: { label: "! ROUTINE SALE", note: "Small discount or an inflated “was” price — listed for completeness." },
};

export function verdictLabel(tier) {
  return (VERDICTS[tier] || VERDICTS.routine).label;
}

export function verdictNote(tier) {
  return (VERDICTS[tier] || VERDICTS.routine).note;
}

// Discount percent, computed from the two prices so the badge can never
// disagree with them. Rounded to the nearest whole percent.
export function discountPercent(sale, usual) {
  if (!usual || usual <= sale) return 0;
  return Math.round((1 - sale / usual) * 100);
}

export function money(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}
