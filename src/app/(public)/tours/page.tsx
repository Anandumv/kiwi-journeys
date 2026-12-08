import { serializeJsonLd } from "@/lib/json-ld";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ToursExplorer } from "@/components/ToursExplorer";
import { getTours } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "New Zealand Day Tours & Scenic Routes",
  description:
    "Browse day tours and scenic one-way journeys across Auckland, Christchurch, Queenstown, Rotorua, Milford Sound and Mount Cook. Book online or enquire.",
  alternates: { canonical: `${SITE_URL}/tours` },
  openGraph: {
    title: "New Zealand Day Tours | Kiwi Globe Tours",
    description: "Day tours and scenic journeys across both islands of New Zealand.",
    url: `${SITE_URL}/tours`,
    images: [{ url: "/images/brand/Hero-Ocean-Alps.jpg", width: 1200, height: 630, alt: "New Zealand Day Tours" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Zealand Day Tours | Kiwi Globe Tours",
    description: "Day tours and scenic journeys across both islands of New Zealand.",
    images: ["/images/brand/Hero-Ocean-Alps.jpg"],
  },
};

export default async function ToursPage() {
  const tours = await getTours();

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "New Zealand Day Tours",
    url: `${SITE_URL}/tours`,
    numberOfItems: tours.length,
    itemListElement: tours.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "TouristTrip",
        "@id": `${SITE_URL}/tours/${t.slug}`,
        url: `${SITE_URL}/tours/${t.slug}`,
        name: t.title,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListLd) }} />

      <section className="border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
          <span className="eyebrow">New Zealand Catalogue</span>
          <h1 className="h-l mt-1.5 text-[var(--fg)]">New Zealand Day Tours &amp; Scenic Routes</h1>
          <p className="mt-2 max-w-2xl text-base text-[var(--fg-muted)]">
            Compare small-group day excursions, regional transfers, and prices in New Zealand dollars.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
        <Suspense fallback={<p className="text-sm text-[var(--fg-muted)]">Loading tours…</p>}>
          <ToursExplorer tours={tours} />
        </Suspense>
      </div>
    </>
  );
}
