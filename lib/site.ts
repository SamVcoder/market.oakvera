// Everything that changes as the business grows lives here.
// Leave a value null to hide it on the site (no "[placeholder]" text ever ships).

export const site = {
  name: "OakVera",
  url: "https://oakvera.com",
  tagline: "Intelligence with purpose.",
  // Public contact details. Null = hidden; the demo form is always shown.
  contact: {
    email: null as string | null,
    phone: null as string | null,
  },
  // Social profiles. Null = icon hidden.
  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
  },
};

// The Voice family: one voice agent per industry. `href` = it has a live page;
// without one the card shows "Coming soon". Order is how they appear on the home page.
export const products: { name: string; sector: string; audience: string; href?: string }[] = [
  { name: "Voice G", sector: "Guest Services", audience: "Hotels, resorts and hospitality" },
  { name: "Voice R", sector: "Restaurants", audience: "Restaurants and food chains", href: "/voice-r" },
  { name: "Voice A", sector: "Automotive", audience: "Dealerships, mechanics and tire shops" },
  { name: "Voice C", sector: "Commercial", audience: "Meat markets, grocery stores and retail", href: "/voice-c" },
  { name: "Voice E", sector: "Enterprise", audience: "Corporate and large-scale business solutions" },
];

// Plan columns (Apple-style). A feature is included from plan index `from` upward.
// PROPOSED split: confirm before launch. `soon` = on the roadmap, not live yet.
// Voice C pricing (commercial). Launch = founding-customer offer for the first 10–20 locations.
export const voiceCPricing = {
  launch: { badge: "Founding customer offer", title: "Launch pricing", note: "First 10–20 locations", tiers: [{ name: "Growth", amount: 249 }, { name: "Pro", amount: 349 }] },
  standard: { title: "Standard pricing", note: "Official long-term pricing", tiers: [{ name: "Growth", amount: 299 }, { name: "Pro", amount: 399 }] },
};

export const planFeatures: { name: string; from: number; soon?: boolean }[] = [
  { name: "Phone ordering", from: 0 },
  { name: "Menu, hours and specials", from: 0 },
  { name: "Live order board", from: 0 },
  { name: "Order changes by phone", from: 1 },
  { name: "Five languages", from: 1 },
  { name: "Remembers returning callers", from: 1 },
  { name: "Text confirmations", from: 2, soon: true },
  { name: "Payment links by text", from: 2, soon: true },
  { name: "POS integration", from: 3, soon: true },
  { name: "Multiple locations", from: 3, soon: true },
];

export const plans = [
  { name: "Essential", amount: 149, price: "$149", unit: "/mo", blurb: "Every call answered. Every order captured." },
  { name: "Growth", amount: 249, price: "$249", unit: "/mo", blurb: "For busy kitchens and loyal regulars." },
  { name: "Pro", amount: 349, price: "$349", unit: "/mo", blurb: "The complete Voice R experience." },
  { name: "Enterprise", amount: null, price: "Custom", unit: " quote", blurb: "For restaurant groups and franchises." },
];
