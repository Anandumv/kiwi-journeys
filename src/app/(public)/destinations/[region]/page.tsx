import { absoluteUrl, serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { TourCard } from "@/components/TourCard";
import { NZ_REGIONS } from "@/data/nz-regions";
import { getDestinations, getTours } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

const regionAliases: Record<string, string> = {
  "hanmer-springs": "christchurch",
  akaroa: "christchurch",
  kaikoura: "christchurch",
  waipara: "christchurch",
  tekapo: "christchurch",
};

const regionMatchers: Record<string, (title: string, dest: string) => boolean> = {
  queenstown: (t, d) => `${t} ${d}`.toLowerCase().includes("queenstown") || `${t} ${d}`.toLowerCase().includes("wanaka") || `${t} ${d}`.toLowerCase().includes("wānaka") || `${t} ${d}`.toLowerCase().includes("glenorchy") || `${t} ${d}`.toLowerCase().includes("arrowtown"),
  milford: (t, d) => `${t} ${d}`.toLowerCase().includes("milford") || `${t} ${d}`.toLowerCase().includes("doubtful") || `${t} ${d}`.toLowerCase().includes("te anau") || `${t} ${d}`.toLowerCase().includes("catlins") || `${t} ${d}`.toLowerCase().includes("dunedin") || `${t} ${d}`.toLowerCase().includes("invercargill"),
  christchurch: (t, d) => `${t} ${d}`.toLowerCase().includes("christchurch") || `${t} ${d}`.toLowerCase().includes("tekapo") || `${t} ${d}`.toLowerCase().includes("cook") || `${t} ${d}`.toLowerCase().includes("arthur") || `${t} ${d}`.toLowerCase().includes("akaroa") || `${t} ${d}`.toLowerCase().includes("kaik") || `${t} ${d}`.toLowerCase().includes("hanmer") || `${t} ${d}`.toLowerCase().includes("waipara"),
  westcoast: (t, d) => `${t} ${d}`.toLowerCase().includes("franz") || `${t} ${d}`.toLowerCase().includes("greymouth") || `${t} ${d}`.toLowerCase().includes("hokitika") || `${t} ${d}`.toLowerCase().includes("west coast"),
  marlborough: (t, d) => `${t} ${d}`.toLowerCase().includes("marlborough") || `${t} ${d}`.toLowerCase().includes("picton") || `${t} ${d}`.toLowerCase().includes("blenheim"),
  tasman: (t, d) => `${t} ${d}`.toLowerCase().includes("nelson") || `${t} ${d}`.toLowerCase().includes("tasman"),
  auckland: (t, d) => `${t} ${d}`.toLowerCase().includes("auckland"),
  northland: (t, d) => `${t} ${d}`.toLowerCase().includes("northland") || `${t} ${d}`.toLowerCase().includes("paihia") || `${t} ${d}`.toLowerCase().includes("bay of islands"),
  rotorua: (t, d) => `${t} ${d}`.toLowerCase().includes("rotorua"),
  waikato: (t, d) => `${t} ${d}`.toLowerCase().includes("waitomo") || `${t} ${d}`.toLowerCase().includes("hobbiton") || `${t} ${d}`.toLowerCase().includes("coromandel") || `${t} ${d}`.toLowerCase().includes("taup") || `${t} ${d}`.toLowerCase().includes("hamilton"),
  taranaki: (t, d) => `${t} ${d}`.toLowerCase().includes("taranaki"),
  manawatu: (t, d) => `${t} ${d}`.toLowerCase().includes("tongariro") || `${t} ${d}`.toLowerCase().includes("taup"),
  hawkesbay: (t, d) => `${t} ${d}`.toLowerCase().includes("hawke") || `${t} ${d}`.toLowerCase().includes("napier"),
  gisborne: (t, d) => `${t} ${d}`.toLowerCase().includes("gisborne"),
  wellington: (t, d) => `${t} ${d}`.toLowerCase().includes("wellington"),
  akaroa: (t, d) => `${t} ${d}`.toLowerCase().includes("akaroa"),
  kaikoura: (t, d) => `${t} ${d}`.toLowerCase().includes("kaik"),
  "hanmer-springs": (t, d) => `${t} ${d}`.toLowerCase().includes("hanmer"),
  waipara: (t, d) => `${t} ${d}`.toLowerCase().includes("waipara"),
  tekapo: (t, d) => `${t} ${d}`.toLowerCase().includes("tekapo"),
};

function findRegionInfo(slug: string) {
  return NZ_REGIONS.find((r) => r.slug === slug) ?? NZ_REGIONS.find((r) => r.slug === regionAliases[slug]);
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const { region } = await params;
  
  const destinations = await getDestinations();
  const dbDest = destinations.find((d) => d.slug === region);
  const info = dbDest && regionAliases[region] ? undefined : findRegionInfo(region);
  const name = info?.region ?? dbDest?.name;
  if (!name) return { title: "Destination" };
  const desc = (info?.intro || dbDest?.intro || dbDest?.blurb || `Explore ${name} tours and custom packages with Kiwi Globe Tours.`).slice(0, 158);
  return {
    title: `${name} Tours & Travel Packages`,
    description: desc,
    alternates: { canonical: `${SITE_URL}/destinations/${region}` },
    openGraph: {
      title: `${name} | Kiwi Globe Tours`,
      description: desc,
      url: `${SITE_URL}/destinations/${region}`,
      images: info?.image ? [{ url: info.image, width: 1200, height: 630, alt: name }] : undefined,
    },
  };
}

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const [destinations, tours] = await Promise.all([getDestinations(), getTours()]);
  
  const dbDest = destinations.find((d) => d.slug === region);
  const info = dbDest && regionAliases[region] ? undefined : findRegionInfo(region);
  if (!info && !dbDest) notFound();

  const name = info?.region ?? dbDest!.name;
  const matcher = regionMatchers[region] ?? ((_title: string, dest: string) => dest.toLowerCase() === name.toLowerCase());
  const regionTours = tours.filter((t) => matcher(t.title, t.destination));
  const pageUrl = `${SITE_URL}/destinations/${region}`;

  const destinationLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "@id": pageUrl,
    name,
    description: info?.intro || dbDest?.blurb || "",
    url: pageUrl,
    image: absoluteUrl(SITE_URL, info?.image || dbDest?.heroImage),
    containedInPlace: { "@type": "Country", name: "New Zealand" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(destinationLd) }} />
      <PageHero
        compact
        eyebrow={info ? `${info.parentRegion} · ${info.island === "north" ? "North Island" : "South Island"}` : "New Zealand Destination"}
        title={name}
        subtitle={info ? undefined : dbDest?.blurb}
        image={info?.image || regionTours[0]?.heroImage || dbDest?.heroImage || "/images/general/arthurs-pass-landscape.jpg"}
        caption={info?.tag || name}
      />

      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
        {info && (
          <section className="grid gap-8 border-b border-[var(--line)] pb-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="h-m text-[var(--fg)]">{info.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">{info.intro}</p>
            </div>
            <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">Best Time to Visit</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{info.best}</p>
              </div>
              <div className="border-t border-[var(--line)] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">Getting There &amp; Stay</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{info.getting}</p>
              </div>
              <Link href={`/private-tours?tour=${encodeURIComponent(name)}`} className="anz-btn anz-btn-solid w-full justify-center">
                Ask about a private trip
              </Link>
            </div>
          </section>
        )}

        {info && info.spots.length > 0 && (
          <section className="border-b border-[var(--line)] py-10">
            <h2 className="h-m text-[var(--fg)]">What to see in {name}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {info.spots.slice(0, 6).map((spot) => (
                <article key={spot.name} className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-5 shadow-xs">
                  <h3 className="font-display text-lg font-bold text-[var(--fg)]">{spot.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{spot.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="py-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Region catalogue</span>
              <h2 className="h-m mt-1 text-[var(--fg)]">Tours featuring {name}</h2>
            </div>
            <Link href={`/tours?q=${encodeURIComponent(name)}`} className="anz-btn anz-btn-ghost">
              Browse all tours
            </Link>
          </div>
          {regionTours.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {regionTours.slice(0, 9).map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-8">
              <p className="text-sm text-[var(--fg-muted)]">
                No scheduled tours are listed right now for this region.
              </p>
              <Link href={`/private-tours?tour=${encodeURIComponent(name)}`} className="anz-btn anz-btn-solid mt-5">
                Ask about {name}
              </Link>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
