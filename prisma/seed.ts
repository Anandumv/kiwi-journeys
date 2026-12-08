import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { tours, destinations } from "../src/data/tours";
import { posts } from "../src/data/blog";
import { site } from "../src/config/site";
import { generateSessions } from "../src/lib/availability";

const prisma = new PrismaClient();

const valueProps = [
  { title: "Small-Group & Private", body: "Travel in comfortable small groups or your own private vehicle — never rushed on a 50-seat coach." },
  { title: "Realistic Drive Times", body: "Itineraries built around actual New Zealand roads, daylight hours and weather flexibility." },
  { title: "Transparent NZD Pricing", body: "Book scheduled day tours directly online or request an itemised written quote for multi-day routes." },
  { title: "Local NZ Support", body: "Planned and operated on the ground in New Zealand with responsive support throughout your trip." },
];

const testimonials = [
  { name: "Maddy R.", country: "Australia", text: "Felt less like a tour and more like a day out with a local mate. Relaxed pace, no rushing, brilliant.", rating: 5, sortOrder: 0 },
  { name: "Devon & Ana", country: "Canada", text: "Milford Sound and the alpine lakes were the highlight of our whole trip. Everything ran seamlessly.", rating: 5, sortOrder: 1 },
  { name: "Hiroshi T.", country: "Japan", text: "Small group, comfortable vehicle, and a guide who knew exactly where the best light and fewest crowds were.", rating: 5, sortOrder: 2 },
];

async function main() {
  console.log("Replacing/seeding tours…");
  const activeSlugs = tours.map((t) => t.slug);
  // Deactivate legacy tours not in the new catalog rather than deleting booked rows.
  await prisma.tour.updateMany({
    where: { slug: { notIn: activeSlugs } },
    data: { isActive: false, featured: false },
  });

  for (const [i, t] of tours.entries()) {
    const data = {
      code: t.code,
      title: t.title,
      summary: t.summary,
      destination: t.destination,
      destinationSlug: deriveDestinationSlug(t.destination),
      category: t.category,
      durationLabel: t.durationLabel,
      durationMins: t.durationMins,
      ageRange: t.ageRange,
      startEnd: t.startEnd,
      pickup: t.pickup,
      priceFromCents: t.priceFromCents,
      heroImage: t.heroImage,
      gallery: t.gallery,
      highlights: t.highlights,
      itinerary: t.itinerary,
      included: t.included,
      optionalUpgrades: t.optionalUpgrades ?? [],
      importantInfo: t.importantInfo ?? [],
      featured: t.featured ?? false,
      closedMonths: t.closedMonths ?? [],
      departureTimes: t.departureTimes,
      departureWeekdays: t.departureWeekdays,
      capacityPerDeparture: t.capacityPerDeparture,
      sortOrder: i,
      isActive: true,
    };
    const tour = await prisma.tour.upsert({
      where: { slug: t.slug },
      create: { slug: t.slug, ...data },
      update: data,
    });

    for (const [j, po] of t.priceOptions.entries()) {
      await prisma.priceOption.upsert({
        where: { tourId_key: { tourId: tour.id, key: po.key } },
        create: { tourId: tour.id, key: po.key, label: po.label, priceCents: po.priceCents, seatsPerUnit: po.seatsPerUnit, sortOrder: j },
        update: { label: po.label, priceCents: po.priceCents, seatsPerUnit: po.seatsPerUnit, sortOrder: j },
      });
    }

    if (t.priceFromCents > 0) {
      await generateSessions({
        tourId: tour.id,
        times: t.departureTimes,
        weekdays: t.departureWeekdays,
        capacity: t.capacityPerDeparture,
        durationMins: t.durationMins,
        horizonDays: 90,
        closedMonths: t.closedMonths,
      });
    }
  }
  console.log(`  Seeded ${tours.length} tours.`);

  console.log("Seeding destinations…");
  for (const [i, d] of destinations.entries()) {
    await prisma.destination.upsert({
      where: { slug: d.slug },
      create: {
        slug: d.slug,
        name: d.name,
        status: d.status,
        blurb: d.blurb,
        intro: d.intro ?? null,
        heroImage: d.heroImage ?? null,
        sortOrder: i,
      },
      update: {
        name: d.name,
        status: d.status,
        blurb: d.blurb,
        intro: d.intro ?? null,
        heroImage: d.heroImage ?? null,
        sortOrder: i,
      },
    });
  }

  console.log("Seeding blog posts…");
  for (const p of posts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: { slug: p.slug, title: p.title, date: new Date(p.date), excerpt: p.excerpt, body: p.body, published: true },
      update: { title: p.title, date: new Date(p.date), excerpt: p.excerpt, body: p.body, published: true },
    });
  }

  console.log("Seeding testimonials…");
  await prisma.testimonial.deleteMany({});
  for (const t of testimonials) await prisma.testimonial.create({ data: t });

  console.log("Seeding site settings…");
  const brand = {
    name: site.name,
    tagline: site.tagline,
    description: site.description,
    phone: site.phone,
    phoneHref: site.phoneHref,
    email: site.email,
    address: site.address,
    currency: site.currency,
    logoImage: "/images/brand/Kiwi-Globe-Tours-NZ-resized.png",
    heroImage: "/images/brand/Queenstown-NZ.jpg",
    footerTagline:
      "Crafting curated journeys across Aotearoa with personalised stays, rentals, activities, transfers, and day tours.",
    social: site.social,
    nav: site.nav,
    valueProps,
    stats: site.stats,
    currencyRates: { NZD: 1, AUD: 0.92, USD: 0.6, GBP: 0.47, EUR: 0.56, INR: 51.5 },
  };
  await prisma.siteSetting.upsert({
    where: { id: "singleton" },
    create: { id: "singleton", ...brand },
    update: brand,
  });

  console.log("Seeding admin user…");
  const email = process.env.ADMIN_EMAIL || "admin@kiwijourneys.example";
  const password = process.env.ADMIN_PASSWORD || "changeme123";
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.upsert({
    where: { email },
    create: { email, passwordHash, name: "Administrator", role: "owner" },
    update: { passwordHash },
  });

  console.log("Done.");
}

function deriveDestinationSlug(dest: string): string {
  const d = dest.toLowerCase();
  if (d.includes("queenstown") || d.includes("glenorchy") || d.includes("arrowtown") || d.includes("wānaka") || d.includes("wanaka")) return "queenstown";
  if (d.includes("milford") || d.includes("doubtful") || d.includes("te anau")) return "milford";
  if (d.includes("west coast") || d.includes("franz") || d.includes("greymouth") || d.includes("hokitika")) return "westcoast";
  if (d.includes("marlborough") || d.includes("picton") || d.includes("blenheim")) return "marlborough";
  if (d.includes("nelson") || d.includes("tasman")) return "tasman";
  if (d.includes("auckland")) return "auckland";
  if (d.includes("northland") || d.includes("paihia") || d.includes("bay of islands")) return "northland";
  if (d.includes("rotorua")) return "rotorua";
  if (d.includes("waitomo") || d.includes("hobbiton") || d.includes("coromandel") || d.includes("taup") || d.includes("hamilton")) return "waikato";
  if (d.includes("taranaki")) return "taranaki";
  if (d.includes("tongariro")) return "manawatu";
  if (d.includes("hawke") || d.includes("napier")) return "hawkesbay";
  if (d.includes("gisborne")) return "gisborne";
  if (d.includes("wellington")) return "wellington";
  return "christchurch";
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
