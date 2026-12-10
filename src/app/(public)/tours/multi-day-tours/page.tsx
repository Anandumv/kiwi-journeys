import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { multiDayPackages, type MultiDayPackage } from "@/data/multi-day";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Multi-Day & Self-Drive New Zealand Tours",
  description:
    "Self-drive & fly-drive packages (5 to 12 days) plus scheduled small-group multi-day tours and custom itineraries across North & South Island New Zealand.",
  alternates: { canonical: `${SITE_URL}/tours/multi-day-tours` },
  openGraph: {
    title: "Multi-Day & Self-Drive New Zealand Tours | Kiwi Globe Tours",
    description:
      "Self-drive tour packages, scheduled small-group circuits, and tailor-made New Zealand multi-day itineraries.",
    url: `${SITE_URL}/tours/multi-day-tours`,
  },
};

function PackageCard({ pkg }: { pkg: MultiDayPackage }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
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
          <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-[var(--fg)]">
            {pkg.priceLabel}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--fg)]">
          {pkg.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-[var(--fg-dim)]">{pkg.routeMeta}</p>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">{pkg.summary}</p>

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
  );
}

export default function MultiDayToursPage() {
  const selfDrive = multiDayPackages.filter((p) => p.kind === "self-drive");
  const scheduled = multiDayPackages.filter((p) => p.kind === "scheduled");
  const custom = multiDayPackages.filter((p) => p.kind === "custom");

  return (
    <>
      <PageHero
        plain
        eyebrow="Multi-Day & Self-Drive"
        title="Self-drive & multi-day New Zealand packages"
        subtitle="Curated 5-to-12-day New Zealand self-drive & fly-drive itineraries, scheduled 2–5 day small-group loops, and bespoke planning."
      />

      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
          <div className="flex flex-wrap gap-2">
            <a href="#self-drive-heading" className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-fg)]">
              Self-Drive ({selfDrive.length})
            </a>
            <a href="#scheduled-heading" className="rounded-full border border-[var(--line)] bg-[var(--bg-paper)] px-4 py-1.5 text-xs font-bold text-[var(--fg-muted)] hover:border-[var(--secondary)]">
              Small-Group ({scheduled.length})
            </a>
            <a href="#custom-heading" className="rounded-full border border-[var(--line)] bg-[var(--bg-paper)] px-4 py-1.5 text-xs font-bold text-[var(--fg-muted)] hover:border-[var(--secondary)]">
              Custom Planning ({custom.length})
            </a>
          </div>
          <Link href="/private-tours" className="anz-btn anz-btn-solid">
            Request Custom Quote
          </Link>
        </div>

        <section aria-labelledby="self-drive-heading" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">01 · Self-Drive Tour Packages</span>
              <h2 id="self-drive-heading" className="h-l mt-1.5 text-[var(--fg)]">
                NZ Self-Drive &amp; Fly-Drive Packages
              </h2>
            </div>
            <Link href="/self-drive-tours" className="text-sm font-bold text-[var(--secondary)] hover:text-[var(--accent)]">
              Dedicated Self-Drive page →
            </Link>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            Independent 5-to-12-day North Island, South Island, and All-NZ self-drive routes inspired by iconic New Zealand touring highways — with vehicle, stays, and domestic flight links arranged to match your dates.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {selfDrive.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>

        <section className="mt-16 scroll-mt-24 border-t border-[var(--line)] pt-12" aria-labelledby="scheduled-heading">
          <span className="eyebrow">02 · Scheduled Small-Group Tours</span>
          <h2 id="scheduled-heading" className="h-l mt-1.5 text-[var(--fg)]">
            Fixed multi-day itineraries
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            Two- to five-day small-group routes departing Auckland, Queenstown and Christchurch, available with or without overnight accommodation arranged for you.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scheduled.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>

        <section className="mt-16 scroll-mt-24 border-t border-[var(--line)] pt-12" aria-labelledby="custom-heading">
          <span className="eyebrow">03 · Custom Multi-Day Planning</span>
          <h2 id="custom-heading" className="h-l mt-1.5 text-[var(--fg)]">
            Tailor-made New Zealand packages
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            Prefer a private driver-guide or combined North &amp; South Island itinerary? Every stage is matched to your dates and pacing.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {custom.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
