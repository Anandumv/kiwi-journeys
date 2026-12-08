// ─────────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH FOR BRAND STRINGS & FALLBACK SETTINGS.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Kiwi Globe Tours",
  shortName: "Kiwi Globe Tours",
  tagline: "New Zealand Travel Packages & Tours",
  description:
    "Custom New Zealand travel packages and small-group day tours across both islands — personalised itineraries, stays, transfers and on-ground support from a New Zealand-based team.",
  phone: "+64 27 230 5342",
  phoneHref: "tel:+64272305342",
  email: "sales@kiwiglobetours.co.nz",
  address: "New Zealand",
  baseUrl: "http://localhost:3000",
  currency: "NZD",
  timezone: "Pacific/Auckland",
  social: {
    facebook: "https://www.facebook.com/share/193YYJk3ib/",
    instagram: "https://www.instagram.com/kiwiglobetours?igsh=MTc2Y29vZDBiYW03aw==",
  },
  stats: [
    { value: "15", label: "Regions across both islands" },
    { value: "80+", label: "Day tours & scenic routes" },
    { value: "100%", label: "New Zealand owned & run" },
    { value: "365", label: "Days a year we plan & run" },
  ],
  nav: [
    { href: "/tours", label: "Day Tours" },
    { href: "/regions", label: "Regions" },
    { href: "/private-tours", label: "Private tours" },
    { href: "/travel-insights", label: "Guides" },
  ],
} as const;

export type Site = typeof site;
