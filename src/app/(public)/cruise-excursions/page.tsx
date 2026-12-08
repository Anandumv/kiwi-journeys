import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getTours } from "@/lib/content";
import { TourCard } from "@/components/TourCard";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Cruise Shore Excursions — Lyttelton & Akaroa",
  description: "Shore excursions timed around your ship's schedule. Small groups, expert guides, Lyttelton and Akaroa, New Zealand.",
  alternates: { canonical: `${SITE_URL}/cruise-excursions` },
  openGraph: {
    title: "Cruise Shore Excursions — Lyttelton & Akaroa | Kiwi Globe Tours",
    description: "Shore excursions timed around your ship's schedule. ",
    url: `${SITE_URL}/cruise-excursions`,
    images: [{ url: "/images/tours/akaroa-swim-with-dolphins/7395a4_4a8fe75394104798b8b10a3092051971-mv2_3.jpg", width: 1200, height: 630, alt: "Cruise Shore Excursions New Zealand" }],
  },
  twitter: { card: "summary_large_image", title: "Cruise Shore Excursions | Kiwi Globe Tours", description: "Shore excursions timed around your ship's schedule. " },
};

export default async function CruisePage() {
  const tours = await getTours();
  const cruiseSlugs = ["akaroa-day-tour", "christchurch-antarctic-centre", "christchurch-city-sightseeing", "akaroa-swim-with-dolphins"];
  const picks = tours.filter((t) => cruiseSlugs.includes(t.slug));
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/cruise-excursions#service`,
    name: "Cruise Shore Excursions — Lyttelton & Akaroa",
    description: "Shore excursions designed for cruise passengers calling at Lyttelton and Akaroa, New Zealand. Port-timed tours with return planned around the ship schedule.",
    url: `${SITE_URL}/cruise-excursions`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "Place", name: "Lyttelton, New Zealand" },
      { "@type": "Place", name: "Akaroa, New Zealand" },
    ],
    serviceType: "Shore Excursion",
    audience: { "@type": "Audience", audienceType: "Cruise Passengers" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cruise Shore Excursions",
      itemListElement: picks.map((t) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "TouristTrip",
          name: t.title,
          url: `${SITE_URL}/tours/${t.slug}`,
        },
      })),
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Cruise Excursions", item: `${SITE_URL}/cruise-excursions` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }} />
      <PageHero plain eyebrow="Port Shore Trips" title="Cruise Shore Excursions" subtitle="Plan a day ashore timed around your ship’s port call in Lyttelton or Akaroa." />
      <div className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10">
        <div className="max-w-3xl rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6 leading-relaxed text-[var(--fg-muted)]">
          <p>
            Calling at Lyttelton or Akaroa? Our shore excursions are timed around your ship&apos;s
            schedule, with pickup and return planned to match port calls. Explore Christchurch, swim
            with rare Hector&apos;s dolphins, or take in the alpine scenery in a single day.
          </p>
          <p className="mt-3 text-sm text-[var(--fg-muted)]">
            Travelling as a group from a cruise line?{" "}
            <Link href="/contact" className="font-bold text-[var(--secondary)] underline underline-offset-4 hover:text-[var(--accent)]">
              Contact us
            </Link>{" "}
            for tailored group rates.
          </p>
        </div>

        <section className="pt-12">
          <span className="eyebrow">Canterbury &amp; Banks Peninsula</span>
          <h2 className="h-l mt-1.5 text-[var(--fg)]">
            Popular with cruise guests
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((t) => <TourCard key={t.slug} tour={t} />)}
          </div>
        </section>
      </div>
    </>
  );
}
