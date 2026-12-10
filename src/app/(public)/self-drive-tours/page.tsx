import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { multiDayPackages } from "@/data/multi-day";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "New Zealand Self-Drive Tour Packages | Kiwi Globe Tours",
  description:
    "Explore 5-to-12-day New Zealand self-drive & fly packages across North and South Islands — rental vehicles, accommodation, and iconic attractions coordinated locally.",
  alternates: { canonical: `${SITE_URL}/self-drive-tours` },
  openGraph: {
    title: "New Zealand Self-Drive Tour Packages | Kiwi Globe Tours",
    description:
      "7-day & 9-day South Island, 5-day North Island, 7-day & 10-day All NZ drive/fly, and 12-day Majestic NZ self-drive packages.",
    url: `${SITE_URL}/self-drive-tours`,
    images: [{ url: "/images/brand/Self-Drive.jpg", width: 1200, height: 630, alt: "Self-Drive Tour Packages New Zealand" }],
  },
};

export default function SelfDriveToursPage() {
  const packages = multiDayPackages.filter((p) => p.kind === "self-drive");

  return (
    <>
      <PageHero
        eyebrow="Independent Touring"
        title="Self-Drive Tour Packages"
        subtitle="Classic New Zealand driving & fly-drive circuits across both islands with rental vehicle, accommodation, and key attractions arranged around your dates."
        image="/images/brand/Self-Drive.jpg"
        caption="Scenic New Zealand highway self-drive route"
      />

      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
            {packages.length} Curated NZ Self-Drive Routes · Left-hand drive · Tailor-made dates
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/tours/multi-day-tours" className="anz-btn anz-btn-ghost">
              All Multi-Day Packages
            </Link>
            <Link href="/private-tours?tour=Self-Drive+Tour+Package" className="anz-btn anz-btn-solid">
              Request Self-Drive Quote
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-soft)]">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {pkg.accomBadge && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#001F34]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    {pkg.accomBadge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--secondary)]">
                    {pkg.durationLabel}
                  </span>
                  <span className="shrink-0 font-mono text-xs font-bold text-[var(--fg)]">
                    {pkg.priceLabel}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--fg)]">
                  {pkg.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-[var(--fg-dim)]">{pkg.routeMeta}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">{pkg.summary}</p>

                {pkg.routeStops && pkg.routeStops.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pkg.routeStops.map((stop) => (
                      <span
                        key={stop}
                        className="rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-muted)]"
                      >
                        {stop}
                      </span>
                    ))}
                  </div>
                )}

                {pkg.itinerary && pkg.itinerary.length > 0 && (
                  <details className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]/70 p-3 text-xs">
                    <summary className="cursor-pointer font-bold text-[var(--secondary)]">
                      View {pkg.itinerary.length}-day itinerary
                    </summary>
                    <ol className="mt-3 space-y-2 border-t border-[var(--line)] pt-3">
                      {pkg.itinerary.map((d) => (
                        <li key={d.day} className="leading-relaxed text-[var(--fg-muted)]">
                          <span className="font-mono font-bold text-[var(--fg)]">{d.day}:</span>{" "}
                          <strong className="text-[var(--fg)]">{d.title}</strong> — {d.detail}
                        </li>
                      ))}
                    </ol>
                  </details>
                )}
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--bg-soft)]/60 px-5 py-3.5">
                <span className="font-mono text-xs text-[var(--fg-muted)]">{pkg.formatLabel}</span>
                <Link
                  href={`/private-tours?tour=${encodeURIComponent(pkg.title)}`}
                  className="text-xs font-bold text-[var(--secondary)] hover:text-[var(--accent)]"
                >
                  Request quote →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Practical Self-Drive Planning Notes */}
        <section className="mt-14 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6 sm:p-8" aria-labelledby="self-drive-notes">
          <span className="eyebrow">Practical Planning</span>
          <h2 id="self-drive-notes" className="h-m mt-1 text-[var(--fg)]">
            What our self-drive packages coordinate
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-paper)] p-5">
              <h3 className="font-bold text-[var(--fg)]">Vehicles &amp; Island Flights</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                Matching rental vehicles across airports, plus seamless domestic flight connections between North &amp; South Islands on All-NZ fly/drive itineraries.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-paper)] p-5">
              <h3 className="font-bold text-[var(--fg)]">Realistic Drive Times</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                Alpine passes and single-lane rural highways take longer than distance suggests — daily legs leave daylight for scenic stops and walks.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-paper)] p-5">
              <h3 className="font-bold text-[var(--fg)]">Key Excursions Timed</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                High-demand experiences such as Milford Sound cruises, Hobbiton Movie Set, and Waitomo Glowworm Caves coordinated cleanly with your overnight stops.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
