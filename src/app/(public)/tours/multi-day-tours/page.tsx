import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { multiDayPackages } from "@/data/multi-day";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Multi-Day New Zealand Tours & Packages",
  description:
    "Scheduled 2-to-5-day small-group tours and tailored multi-day North & South Island New Zealand packages planned by Kiwi Globe Tours.",
  alternates: { canonical: `${SITE_URL}/tours/multi-day-tours` },
  openGraph: {
    title: "Multi-Day New Zealand Tours & Packages | Kiwi Globe Tours",
    description: "Journeys measured in days, not hours — scheduled and tailor-made New Zealand multi-day itineraries.",
    url: `${SITE_URL}/tours/multi-day-tours`,
  },
};

export default function MultiDayToursPage() {
  const scheduled = multiDayPackages.filter((p) => p.kind === "scheduled");
  const custom = multiDayPackages.filter((p) => p.kind === "custom");

  return (
    <>
      <PageHero
        plain
        eyebrow="Multi-Day Packages"
        title="Multi-day journeys across both islands"
        subtitle="Scheduled 2–5 day small-group circuits and bespoke North & South Island itineraries."
      />

      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
            Tailored NZD quotes · Flexible dates &amp; accommodation options
          </p>
          <Link href="/private-tours" className="anz-btn anz-btn-solid">
            Request Custom Quote
          </Link>
        </div>

        <section aria-labelledby="scheduled-heading">
          <span className="eyebrow">01 · Scheduled Small-Group Tours</span>
          <h2 id="scheduled-heading" className="h-l mt-1.5 text-[var(--fg)]">
            Fixed multi-day itineraries
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            Two- to five-day small-group routes departing Auckland, Queenstown and Christchurch, available with or without overnight accommodation arranged for you.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scheduled.map((pkg) => (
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
                      {pkg.routeMeta} · {pkg.durationLabel}
                    </span>
                    <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[var(--fg)]">
                      {pkg.priceLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--fg)]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">{pkg.summary}</p>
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
        </section>

        <section className="mt-16 border-t border-[var(--line)] pt-12" aria-labelledby="custom-heading">
          <span className="eyebrow">02 · Custom Multi-Day Planning</span>
          <h2 id="custom-heading" className="h-l mt-1.5 text-[var(--fg)]">
            Tailor-made New Zealand packages
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            Prefer a private driver-guide, self-drive route, or combined North &amp; South Island itinerary? Every stage is matched to your dates and pacing.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {custom.map((pkg) => (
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
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--secondary)]">
                    {pkg.routeMeta} · {pkg.durationLabel}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--fg)]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">{pkg.summary}</p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--bg-soft)]/60 px-5 py-3.5">
                  <span className="font-mono text-xs font-medium text-[var(--fg-muted)]">{pkg.priceLabel}</span>
                  <Link
                    href={`/private-tours?tour=${encodeURIComponent(pkg.title)}`}
                    className="text-xs font-bold text-[var(--secondary)] hover:text-[var(--accent)]"
                  >
                    Plan this route →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
