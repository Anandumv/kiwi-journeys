import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSiteSettings, getTours } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const description = `${s.name} is a New Zealand travel specialist designing custom North & South Island itineraries, self-drive packages, and small-group day tours.`;
  return {
    title: "About Us",
    description,
    alternates: { canonical: `${SITE_URL}/about` },
    openGraph: {
      title: `About ${s.name} — New Zealand Travel Specialist`,
      description,
      url: `${SITE_URL}/about`,
      images: [{ url: "/images/brand/Queenstown-NZ.jpg", width: 1200, height: 630, alt: `About ${s.name}` }],
    },
  };
}

const PILLARS = [
  {
    no: "01",
    title: "Tailored Experience",
    body: "Whether joining a scheduled small-group day outing or booking a custom multi-day itinerary, trips are shaped around realistic driving times and your pace.",
  },
  {
    no: "02",
    title: "Insider Expertise",
    body: "Routes planned with local knowledge of New Zealand roads, seasonal daylight, scenic viewpoints, and stops away from crowded schedules.",
  },
  {
    no: "03",
    title: "Heartfelt Hospitality",
    body: "Clear communication from first enquiry to departure day, including return-time coordination for cruise guests and airport connections.",
  },
  {
    no: "04",
    title: "Local NZ Presence",
    body: "Based in New Zealand with direct relationships across stays, rental vehicles, local drivers, and regional activity operators nationwide.",
  },
];

const SERVICES = [
  {
    title: "Small-Group Day Excursions",
    body: "Curated day tours and scenic point-to-point transfers across Canterbury, Queenstown, Rotorua, Auckland, and Fiordland.",
    href: "/tours",
    cta: "Browse day tours →",
  },
  {
    title: "Self-Drive & Fly Packages",
    body: "5-to-12-day North Island, South Island, and All-NZ self-drive routes with rental vehicles, domestic flights, and accommodation arranged.",
    href: "/self-drive-tours",
    cta: "View self-drive packages →",
  },
  {
    title: "Private & Custom Itineraries",
    body: "Driver-guided vehicles and tailored family, couples, or small-group holidays built around your exact travel dates.",
    href: "/private-tours",
    cta: "Plan a private trip →",
  },
  {
    title: "Cruise Shore Excursions",
    body: "Port-timed day trips from Lyttelton and Akaroa designed carefully around ship arrival and departure schedules.",
    href: "/cruise-excursions",
    cta: "Explore shore trips →",
  },
];

export default async function AboutPage() {
  const [site, tours] = await Promise.all([getSiteSettings(), getTours()]);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about`,
    url: `${SITE_URL}/about`,
    name: `About ${site.name}`,
    description: site.description,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgLd) }} />

      <PageHero
        eyebrow="About Kiwi Globe Tours"
        title="New Zealand travel, planned by people who know the roads"
        subtitle="Custom travel packages, 5-to-12-day self-drive circuits, and small-group day tours across Aotearoa for travellers from around the world."
        image="/images/brand/Queenstown-NZ.jpg"
        caption="Queenstown & Southern Lakes, New Zealand"
      />

      {/* Section 1: Identity & Worldwide Guests */}
      <section className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20" aria-labelledby="who-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <span className="eyebrow">Travel New Zealand</span>
            <h2 id="who-heading" className="h-l text-[var(--fg)]">
              Custom New Zealand itineraries for independent, family &amp; group travellers
            </h2>
            <p className="text-base leading-relaxed text-[var(--fg-muted)]">
              {site.name} plans and operates small-group day tours, private driver-guided outings, and multi-day
              New Zealand travel packages across both the North and South Islands — built around realistic drive
              times rather than rushed one-size-fits-all schedules.
            </p>
            <p className="text-base leading-relaxed text-[var(--fg-muted)]">
              Whether you are visiting from India, Australia, the United Kingdom, the United States, or travelling
              domestically, our New Zealand-based team coordinates accommodation, vehicles, regional transfers,
              and local activities from first enquiry to the day you fly home.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/tours" className="anz-btn anz-btn-solid">
                Browse Day Tours
              </Link>
              <Link href="/self-drive-tours" className="anz-btn anz-btn-ghost">
                Self-Drive Packages
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
              <div className="font-mono text-2xl font-bold text-[var(--accent)]">100%</div>
              <div className="mt-1.5 text-sm font-medium text-[var(--fg-muted)]">
                New Zealand owned &amp; operated team
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
              <div className="font-mono text-2xl font-bold text-[var(--accent)]">
                {tours.length > 0 ? tours.length : "80+"}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[var(--fg-muted)]">
                Day routes &amp; scenic transfers
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
              <div className="font-mono text-2xl font-bold text-[var(--accent)]">15</div>
              <div className="mt-1.5 text-sm font-medium text-[var(--fg-muted)]">
                Regions across North &amp; South Islands
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
              <div className="font-mono text-2xl font-bold text-[var(--accent)]">365</div>
              <div className="mt-1.5 text-sm font-medium text-[var(--fg-muted)]">
                Days a year planning &amp; on-ground help
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Four Pillars */}
      <section className="border-y border-[var(--line)] bg-[var(--bg-soft)]" aria-labelledby="pillars-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">How We Operate</span>
            <h2 id="pillars-heading" className="h-l mt-1.5 text-[var(--fg)]">
              Built around clarity, pacing, and local care
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => (
              <article
                key={item.no}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-xs"
              >
                <span className="font-mono text-xs font-bold text-[var(--secondary)]">{item.no}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--fg)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Both Islands */}
      <section className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20" aria-labelledby="islands-heading">
        <div className="max-w-2xl">
          <span className="eyebrow">Across Aotearoa</span>
          <h2 id="islands-heading" className="h-l mt-1.5 text-[var(--fg)]">
            Two distinct islands, linked cleanly
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--fg-muted)]">
            Explore one island deeply or connect both by road, domestic flight, scenic rail, or Cook Strait ferry.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/regions?island=north"
            className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-soft)]">
              <Image
                src="/images/brand/Viaduct.jpg"
                alt="Auckland Harbour and North Island coast"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
                Te Ika-a-Māui
              </span>
              <h3 className="mt-1 font-display text-2xl font-black text-[var(--fg)]">North Island</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                Auckland harbours, Bay of Islands coast, Waitomo glowworm caves, Hobbiton Movie Set, Rotorua
                geothermal valleys, Lake Taupō, and Wellington.
              </p>
              <span className="mt-4 inline-block text-xs font-bold text-[var(--secondary)]">
                Explore North Island regions →
              </span>
            </div>
          </Link>

          <Link
            href="/regions?island=south"
            className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-soft)]">
              <Image
                src="/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg"
                alt="Southern Alps and South Island alpine passes"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
                Te Waipounamu
              </span>
              <h3 className="mt-1 font-display text-2xl font-black text-[var(--fg)]">South Island</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                Canterbury plains, Akaroa, Arthur&apos;s Pass alpine crossing, West Coast glaciers, turquoise Lake
                Tekapo, Aoraki / Mount Cook, Wānaka, Queenstown, and Milford Sound.
              </p>
              <span className="mt-4 inline-block text-xs font-bold text-[var(--secondary)]">
                Explore South Island regions →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Section 4: Ways We Plan */}
      <section className="border-t border-[var(--line)] bg-[var(--bg-soft)]" aria-labelledby="services-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">What We Plan</span>
              <h2 id="services-heading" className="h-l mt-1.5 text-[var(--fg)]">
                Journeys tailored to your schedule
              </h2>
            </div>
            <Link href="/contact" className="anz-btn anz-btn-solid">
              Speak with our team
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--secondary)]/60 hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--fg)] group-hover:text-[var(--secondary)]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{svc.body}</p>
                </div>
                <span className="mt-5 text-xs font-bold text-[var(--secondary)]">{svc.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
