// data.js — the deals. One job: the verified deal list.
// Every price below was re-checked at the store or in a deals source naming
// the store on 27 November 2026 by the build agent. Three benchmark deals
// were DROPPED at re-check and are not here: AirPods Pro 3 at Target
// ($179.99, no fresh source, conflicting $169.99 in a Target ad), TCL 75"
// QM6K at Walmart ($598 was the 65" price; the 75" is $698 and out of stock),
// Alienware 16 Aurora at Dell ($1,099.99 base config sold out). Two prices
// moved and were corrected (Beats Studio Buds+ usual $150 -> $169.95;
// DualSense Edge $170 -> $169); one store was corrected (HP OmniBook 5 is
// Best Buy, not Amazon). CHECKED_LABEL is the build-time re-check time,
// frozen as a static string so the hand-in program stays deterministic
// (no runtime clock).

export const CHECKED_LABEL = "27 Nov 2026, 14:15 WIB";

// Hero re-check: the Deal of the Day price was re-verified live on the
// store page at build time (Best Buy product page + dealnews, both still
// $799.99, Save $1,700, comp value $2,499.99). Frozen as a static string
// like CHECKED_LABEL so the hand-in program stays deterministic.
export const HERO_RECHECK_LABEL = "27 Nov 2026, 20:34 WIB";

// verdict: "new-low" = lowest price ever reported for this product.
// "strong" = a big cut, or within a few dollars of the lowest ever.
// "routine" = small discount or an inflated "was" price, listed honestly.
export const DEALS = [
  // Audio & headphones
  { id: "airpods-pro-3-amazon", product: "Apple AirPods Pro 3", category: "Audio", store: "Amazon", sale: 149, usual: 249, verdict: "new-low", source: "CNN Underscored" },
  { id: "airpods-pro-3-walmart", product: "Apple AirPods Pro 3", category: "Audio", store: "Walmart", sale: 149, usual: 249, verdict: "new-low", source: "CNN Underscored" },
  { id: "airpods-max-2-amazon", product: "Apple AirPods Max 2", category: "Audio", store: "Amazon", sale: 419, usual: 549, verdict: "strong", source: "CNN Underscored" },
  { id: "airpods-4-walmart", product: "Apple AirPods 4", category: "Audio", store: "Walmart", sale: 89, usual: 129.99, verdict: "strong", source: "CNN Underscored" },
  { id: "beats-buds-plus-amazon", product: "Beats Studio Buds+", category: "Audio", store: "Amazon", sale: 89.95, usual: 169.95, verdict: "strong", source: "CNN Underscored" },
  { id: "beats-studio-pro-walmart", product: "Beats Studio Pro", category: "Audio", store: "Walmart", sale: 99, usual: 299, verdict: "new-low", source: "dealnews", note: "Matte White & White/Black only at $99." },
  { id: "sony-xm5-bestbuy", product: "Sony WH-1000XM5", category: "Audio", store: "Best Buy", sale: 169.99, usual: 398, verdict: "new-low", source: "CNN Underscored" },
  { id: "sony-xm6-amazon", product: "Sony WH-1000XM6", category: "Audio", store: "Amazon", sale: 348, usual: 459.99, verdict: "new-low", source: "CNN Underscored" },
  { id: "powerbeats-pro-2-amazon", product: "Beats Powerbeats Pro 2", category: "Audio", store: "Amazon", sale: 179.95, usual: 249.99, verdict: "strong", source: "CNN Underscored" },
  // TVs
  { id: "tcl-s4cf-65-bestbuy", product: 'TCL 65" S4CF 4K Fire TV', category: "TVs", store: "Best Buy", sale: 229.99, usual: 469.99, verdict: "new-low", source: "Best Buy" },
  { id: "hisense-qd5-98-bestbuy", product: 'Hisense 98" QD5 QLED TV', category: "TVs", store: "Best Buy", sale: 799.99, usual: 2500, verdict: "new-low", source: "dealnews" },
  { id: "lg-b6-48-bestbuy", product: 'LG 48" B6 OLED TV', category: "TVs", store: "Best Buy", sale: 599.99, usual: 1199.99, verdict: "strong", source: "Best Buy" },
  { id: "samsung-s84h-65-bestbuy", product: 'Samsung 65" S84H OLED TV', category: "TVs", store: "Best Buy", sale: 899.99, usual: 2099.99, verdict: "strong", source: "Best Buy" },
  { id: "lg-c6-55-bestbuy", product: 'LG 55" C6 OLED TV', category: "TVs", store: "Best Buy", sale: 999.99, usual: 1999.99, verdict: "strong", source: "WowTechToday", note: "Usual price is Best Buy's comparison value." },
  { id: "hisense-u6pro-65-amazon", product: 'Hisense 65" U6 Pro Mini-LED TV', category: "TVs", store: "Amazon", sale: 529.99, usual: 1099.99, verdict: "strong", source: "CNN Underscored" },
  { id: "hisense-qd5-75-bestbuy", product: 'Hisense 75" QD5 QLED TV', category: "TVs", store: "Best Buy", sale: 379.99, usual: 699.99, verdict: "strong", source: "Best Buy" },
  { id: "lg-b6-65-amazon", product: 'LG 65" B6 OLED TV', category: "TVs", store: "Amazon", sale: 1199.99, usual: 1999.99, verdict: "strong", source: "CNN Underscored" },
  { id: "lg-b6-65-bestbuy", product: 'LG 65" B6 OLED TV', category: "TVs", store: "Best Buy", sale: 1200, usual: 1999.99, verdict: "strong", source: "CNN Underscored" },
  // Laptops & computing
  { id: "macbook-air-m5-amazon", product: 'MacBook Air 13" M5 (16GB/512GB)', category: "Laptops", store: "Amazon", sale: 999.99, usual: 1299, verdict: "strong", source: "9to5Toys" },
  { id: "macbook-neo-amazon", product: "MacBook Neo 256GB", category: "Laptops", store: "Amazon", sale: 599.99, usual: 699, verdict: "routine", source: "MacRumors" },
  { id: "macbook-pro-m6-amazon", product: 'MacBook Pro 14" M6 (16GB/1TB)', category: "Laptops", store: "Amazon", sale: 1779, usual: 1999, verdict: "routine", source: "9to5Mac", note: "Clip the on-page coupon; Space Black only at this price." },
  { id: "dell-xps-13-dell", product: "Dell XPS 13 (Core 5/8GB/256GB)", category: "Laptops", store: "Dell", sale: 549.99, usual: 749.99, verdict: "strong", source: "9to5Toys" },
  { id: "hp-omnibook-5-bestbuy", product: 'HP OmniBook 5 14" OLED', category: "Laptops", store: "Best Buy", sale: 449, usual: 800, verdict: "strong", source: "TechSpot" },
  { id: "ideapad-slim-3-bestbuy", product: "Lenovo IdeaPad Slim 3 Chromebook", category: "Laptops", store: "Best Buy", sale: 189, usual: 419, verdict: "new-low", source: "CNN Underscored" },
  { id: "ryzen-9850x3d-amazon", product: "AMD Ryzen 7 9850X3D", category: "Laptops", store: "Amazon", sale: 399.99, usual: 499, verdict: "strong", source: "TechSpot", note: "$399.99 after clipping the $46 on-page coupon (shelf price $445.99)." },
  // Gaming
  { id: "switch2-walmart", product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Walmart", sale: 499.99, usual: 549.99, verdict: "routine", source: "Nintendo Wire" },
  { id: "switch2-amazon", product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Amazon", sale: 499.99, usual: 549.99, verdict: "routine", source: "MacRumors" },
  { id: "switch2-bestbuy", product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Best Buy", sale: 499.99, usual: 549.99, verdict: "routine", source: "CNN Underscored" },
  { id: "switch2-target", product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Target", sale: 499.99, usual: 549.99, verdict: "routine", source: "MacRumors" },
  { id: "dualsense-edge-amazon", product: "DualSense Edge (PS5)", category: "Gaming", store: "Amazon", sale: 169, usual: 199.99, verdict: "strong", source: "GamesRadar" },
  { id: "dualsense-amazon", product: "DualSense Wireless Controller (PS5)", category: "Gaming", store: "Amazon", sale: 54.99, usual: 74.99, verdict: "strong", source: "DealNews" },
  { id: "xbox-controller-gamestop", product: "Xbox Wireless Controller (Carbon Black)", category: "Gaming", store: "GameStop", sale: 39.99, usual: 64.99, verdict: "strong", source: "FullCleared" },
  { id: "spiderman-2-amazon", product: "Marvel's Spider-Man 2 (PS5)", category: "Gaming", store: "Amazon", sale: 29.99, usual: 69.99, verdict: "new-low", source: "9to5Toys" },
  { id: "quest-3s-target", product: "Meta Quest 3S 128GB bundle", category: "Gaming", store: "Target", sale: 297.49, usual: 349.99, verdict: "routine", source: "FlashDealFeed", note: "Headset + GOLF+ bundle; includes a $50 Target GiftCard." },
  // Home, kitchen & vacuums
  { id: "dyson-v15-amazon", product: "Dyson V15 Detect", category: "Home", store: "Amazon", sale: 599, usual: 849.99, verdict: "strong", source: "CNN Underscored" },
  { id: "dyson-v9-amazon", product: "Dyson V9 Motorbar", category: "Home", store: "Amazon", sale: 269.99, usual: 599.99, verdict: "new-low", source: "CNN Underscored" },
  { id: "dyson-v8-amazon", product: "Dyson V8 Cyclone", category: "Home", store: "Amazon", sale: 299, usual: 399.99, verdict: "strong", source: "CNN Underscored" },
  { id: "shark-stratos-amazon", product: "Shark Stratos Upright Vacuum", category: "Home", store: "Amazon", sale: 264.99, usual: 529.99, verdict: "strong", source: "ShoppingPicker" },
  { id: "ninja-flip-amazon", product: "Ninja Flip Air Fryer SP151", category: "Home", store: "Amazon", sale: 139.95, usual: 249.99, verdict: "strong", source: "Pickoryx" },
  { id: "ninja-slushi-walmart", product: "Ninja SLUSHi Frozen Drink Maker", category: "Home", store: "Walmart", sale: 169, usual: 319, verdict: "strong", source: "Walmart", note: "Green in stock; Silver sold out." },
  // Toys, wearables & Apple
  { id: "lego-red-panda-walmart", product: "LEGO Creator Red Panda", category: "Toys & Wearables", store: "Walmart", sale: 15, usual: 29.99, verdict: "strong", source: "Walmart" },
  { id: "apple-watch-s12-walmart", product: "Apple Watch Series 12 GPS 42mm", category: "Toys & Wearables", store: "Walmart", sale: 299, usual: 399, verdict: "strong", source: "Mashable" },
  { id: "apple-watch-se3-amazon", product: "Apple Watch SE 3", category: "Toys & Wearables", store: "Amazon", sale: 179, usual: 249.99, verdict: "strong", source: "CNN Underscored" },
  { id: "ipad-11-walmart", product: 'iPad 11-inch (A16, 128GB)', category: "Toys & Wearables", store: "Walmart", sale: 379, usual: 449, verdict: "strong", source: "Walmart" },
  { id: "airtag-2-amazon", product: "Apple AirTag 2 (single)", category: "Toys & Wearables", store: "Amazon", sale: 18, usual: 29, verdict: "new-low", source: "MacRumors" },
];

// Cross-store compare: the same product at more than one store, each price
// verified today. The lowest price is highlighted by the renderer.
export const COMPARE = [
  { product: "Apple AirPods Pro 3", dealIds: ["airpods-pro-3-amazon", "airpods-pro-3-walmart"] },
  { product: "Nintendo Switch 2 + Mario Kart World bundle", dealIds: ["switch2-walmart", "switch2-amazon", "switch2-bestbuy", "switch2-target"] },
  { product: 'LG 65" B6 OLED TV', dealIds: ["lg-b6-65-amazon", "lg-b6-65-bestbuy"] },
];
