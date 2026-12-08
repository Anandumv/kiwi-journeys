import { prisma } from "./db";
import type { Tour, PriceOption } from "@/data/tours";
import { tours as staticTours, destinations as staticDestinations } from "@/data/tours";
import { posts as staticPosts } from "@/data/blog";

// Publication state comes from the CMS. Bundled tours/posts are only an
// explicitly enabled demo fallback, never a substitute for unpublished records.

export type SiteSettings = {
  name: string;
  tagline: string;
  description: string;
  logoImage: string | null;
  phone: string;
  phoneHref: string;
  email: string;
  address: string;
  currency: string;
  heroImage: string;
  footerTagline: string;
  social: Record<string, string>;
  stats: { value: string; label: string }[];
  nav: { href: string; label: string }[];
  valueProps: { title: string; body: string }[];
  currencyRates: Record<string, number>;
};

export type DestinationItem = {
  slug: string; name: string; status: string; blurb: string; intro: string | null; heroImage: string | null;
};
export type BlogPostItem = {
  slug: string; title: string; date: string; excerpt: string; body: string[]; coverImage: string | null;
};
export type TestimonialItem = { name: string; country: string; text: string; rating: number };

const STATIC_VALUE_PROPS = [
  { title: "Small-Group & Private", body: "Travel in comfortable small groups or your own private vehicle — never rushed on a 50-seat coach." },
  { title: "Realistic Drive Times", body: "Itineraries built around actual New Zealand roads, daylight hours and weather flexibility." },
  { title: "Transparent NZD Pricing", body: "Book scheduled day tours directly online or request an itemised written quote for multi-day routes." },
  { title: "Local NZ Support", body: "Planned and operated on the ground in New Zealand with responsive support throughout your trip." },
];

const DEFAULT_SETTINGS: SiteSettings = {
  name: "Kiwi Globe Tours",
  tagline: "New Zealand Travel Packages & Tours",
  description:
    "Custom New Zealand travel packages and day tours across both islands — personalised itineraries, stays, transfers and on-ground support from a New Zealand-based team.",
  logoImage: "/images/brand/Kiwi-Globe-Tours-NZ-resized.png",
  phone: "+64 27 230 5342",
  phoneHref: "tel:+64272305342",
  email: "sales@kiwiglobetours.co.nz",
  address: "New Zealand",
  currency: "NZD",
  heroImage: "/images/brand/hero-aotearoa.jpg",
  footerTagline:
    "Small-group and private day trips around New Zealand.",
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
  valueProps: STATIC_VALUE_PROPS,
  currencyRates: { NZD: 1, AUD: 0.92, USD: 0.6, GBP: 0.47, EUR: 0.56, INR: 51.5 },
};

const staticDestinationItems: DestinationItem[] = staticDestinations.map((d) => ({
  slug: d.slug, name: d.name, status: d.status, blurb: d.blurb, intro: d.intro ?? null, heroImage: d.heroImage ?? null,
}));
const staticPostItems: BlogPostItem[] = staticPosts.map((p) => ({
  slug: p.slug, title: p.title, date: new Date(p.date).toISOString(), excerpt: p.excerpt, body: p.body, coverImage: p.coverImage ?? null,
}));

type DbTour = Awaited<ReturnType<typeof fetchToursRaw>>[number];
function toTour(t: DbTour): Tour {
  return {
    slug: t.slug, code: t.code, title: t.title, destination: t.destination,
    category: t.category as Tour["category"], durationLabel: t.durationLabel, durationMins: t.durationMins,
    ageRange: t.ageRange, startEnd: t.startEnd, pickup: t.pickup, summary: t.summary,
    priceFromCents: t.priceFromCents, heroImage: t.heroImage, gallery: t.gallery, highlights: t.highlights,
    itinerary: t.itinerary, included: t.included, optionalUpgrades: t.optionalUpgrades, importantInfo: t.importantInfo,
    featured: t.featured, closedMonths: t.closedMonths, departureTimes: t.departureTimes,
    departureWeekdays: t.departureWeekdays, capacityPerDeparture: t.capacityPerDeparture,
    priceOptions: t.priceOptions.map((p): PriceOption => ({ key: p.key, label: p.label, priceCents: p.priceCents, seatsPerUnit: p.seatsPerUnit })),
  };
}

function fetchToursRaw() {
  return prisma.tour.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: { priceOptions: { orderBy: { sortOrder: "asc" } } },
  });
}

export async function getTours(): Promise<Tour[]> {
  try {
    const rows = await fetchToursRaw();
    return rows.map(toTour);
  } catch {
    return process.env.CONTENT_DEMO_MODE === "true" ? staticTours : [];
  }
}

export async function getTour(slug: string): Promise<Tour | null> {
  try {
    const t = await prisma.tour.findFirst({ where: { slug, isActive: true }, include: { priceOptions: { orderBy: { sortOrder: "asc" } } } });
    return t ? toTour(t) : null;
  } catch {
    /* fall through to static */
  }
  return process.env.CONTENT_DEMO_MODE === "true" ? staticTours.find((t) => t.slug === slug) ?? null : null;
}

export async function getDestinations(): Promise<DestinationItem[]> {
  try {
    const rows = await prisma.destination.findMany({
      orderBy: { sortOrder: "asc" },
      select: { slug: true, name: true, status: true, blurb: true, intro: true, heroImage: true },
    });
    return rows;
  } catch {
    return staticDestinationItems;
  }
}

export async function getPosts(): Promise<BlogPostItem[]> {
  try {
    const rows = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { date: "desc" } });
    return rows.map((p) => ({ slug: p.slug, title: p.title, date: p.date.toISOString(), excerpt: p.excerpt, body: p.body, coverImage: p.coverImage }));
  } catch {
    /* fall through */
  }
  return process.env.CONTENT_DEMO_MODE === "true" ? staticPostItems : [];
}

export async function getPost(slug: string): Promise<BlogPostItem | null> {
  try {
    const p = await prisma.blogPost.findFirst({ where: { slug, published: true } });
    return p ? { slug: p.slug, title: p.title, date: p.date.toISOString(), excerpt: p.excerpt, body: p.body, coverImage: p.coverImage } : null;
  } catch {
    /* fall through */
  }
  return process.env.CONTENT_DEMO_MODE === "true" ? staticPostItems.find((p) => p.slug === slug) ?? null : null;
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    const rows = await prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, select: { name: true, country: true, text: true, rating: true } });
    return rows;
  } catch {
    return [];
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  let s;
  try {
    s = await prisma.siteSetting.findUnique({ where: { id: "singleton" } });
  } catch {
    return DEFAULT_SETTINGS;
  }
  if (!s) return DEFAULT_SETTINGS;
  return {
    name: s.name, tagline: s.tagline, description: s.description, logoImage: s.logoImage,
    phone: s.phone, phoneHref: s.phoneHref, email: s.email, address: s.address, currency: s.currency,
    heroImage: s.heroImage, footerTagline: s.footerTagline,
    social: s.social as Record<string, string>,
    stats: s.stats as { value: string; label: string }[],
    nav: s.nav as { href: string; label: string }[],
    valueProps: s.valueProps as { title: string; body: string }[],
    currencyRates: s.currencyRates as Record<string, number>,
  };
}
