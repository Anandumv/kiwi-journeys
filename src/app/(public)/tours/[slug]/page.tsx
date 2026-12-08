import { absoluteUrl, serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { getTour, getTours, getSiteSettings } from "@/lib/content";
import { Gallery } from "@/components/Gallery";
import { TourCard } from "@/components/TourCard";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import { formatNZD } from "@/lib/money";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

function isoMinutes(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `PT${h > 0 ? `${h}H` : ""}${m > 0 ? `${m}M` : ""}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTour(slug);
  if (!tour) return { title: "Tour" };
  const url = `${SITE_URL}/tours/${tour.slug}`;
  const image = tour.heroImage || tour.gallery?.[0] || "";
  const seoTitle = `${tour.title} | ${tour.destination} Tour`;
  const terms =
    tour.priceFromCents > 0
      ? ` From ${formatNZD(tour.priceFromCents)} pp. Full refund 72+ hrs before. Book online.`
      : ` Tailor-made New Zealand day tour. Request a quote from Kiwi Globe Tours.`;
  const room = 158 - terms.length;
  const lead =
    tour.summary.length <= room
      ? tour.summary
      : `${tour.summary.slice(0, Math.max(40, room - 1)).replace(/[\s,;:—–-]+\S*$/, "")}…`;
  const seoDesc = `${lead}${terms}`;
  return {
    title: seoTitle,
    description: seoDesc,
    alternates: { canonical: url },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      type: "article",
      url,
      images: image ? [{ url: image, width: 1200, height: 630, alt: tour.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title: seoTitle, description: seoDesc, images: image ? [image] : undefined },
  };
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [tour, allTours, settings] = await Promise.all([getTour(slug), getTours(), getSiteSettings()]);
  if (!tour) notFound();

  const isPoa = tour.priceFromCents <= 0;
  const actionHref = isPoa ? `/private-tours?tour=${encodeURIComponent(tour.title)}` : `/tours/${tour.slug}/book`;
  const actionLabel = isPoa ? "Request tailored quote" : "Check dates & book";

  const related = allTours.filter((t) => t.slug !== tour.slug && t.category === tour.category).slice(0, 3);

  const pageUrl = `${SITE_URL}/tours/${tour.slug}`;
  const ldImages = (tour.gallery.length ? tour.gallery : [tour.heroImage])
    .map((src) => absoluteUrl(SITE_URL, src))
    .filter((src): src is string => Boolean(src));

  const tripLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": pageUrl,
    name: tour.title,
    description: tour.summary,
    url: pageUrl,
    image: ldImages.length ? ldImages : undefined,
    duration: isoMinutes(tour.durationMins),
    touristType: { "@type": "Audience", audienceType: "Tourists" },
    itinerary: tour.itinerary.length
      ? {
          "@type": "ItemList",
          numberOfItems: tour.itinerary.length,
          itemListElement: tour.itinerary.map((step, i) => ({ "@type": "ListItem", position: i + 1, description: step })),
        }
      : undefined,
    provider: { "@id": `${SITE_URL}/#organization` },
    tourOperator: { "@id": `${SITE_URL}/#organization` },
    ...(isPoa
      ? {}
      : {
          offers: {
            "@type": "Offer",
            url: `${pageUrl}/book`,
            price: (tour.priceFromCents / 100).toFixed(2),
            priceCurrency: "NZD",
            availability: "https://schema.org/InStock",
            validFrom: new Date().toISOString().split("T")[0],
          },
        }),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Tours", item: `${SITE_URL}/tours` },
      { "@type": "ListItem", position: 3, name: tour.title, item: pageUrl },
    ],
  };

  return (
    <div className="bg-[var(--bg)] pb-24 lg:pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(tripLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }} />

      {/* Top Breadcrumb Bar */}
      <div className="mx-auto max-w-[1280px] px-6 pt-8 pb-4 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <Link href="/tours" className="text-[var(--secondary)] transition-colors hover:text-[var(--accent)]">
            ← All day tours
          </Link>
          <span className="text-[var(--fg-dim)]" aria-hidden="true">/</span>
          <span className="font-mono font-medium text-[var(--fg-muted)]">{tour.destination}</span>
        </nav>
      </div>

      {/* Main 12-Col Layout */}
      <div className="mx-auto max-w-[1280px] px-6 pt-2 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-10">
        {/* Left 7 Cols */}
        <div className="space-y-10 lg:col-span-7">
          <ViewTransition name={`tour-photo-${tour.slug}`} share="morph">
            <div>
              <Gallery images={tour.gallery.length ? tour.gallery : [tour.heroImage].filter(Boolean)} title={tour.title} />
            </div>
          </ViewTransition>

          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--secondary)]">
              {tour.durationLabel} · {tour.destination}
            </span>
            <h1 id="tour-title" className="h-l mt-2 text-[var(--fg)]">
              {tour.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--fg-muted)]">{tour.summary}</p>
          </div>

          {/* 3 Fact Tiles */}
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
              <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                Duration
              </dt>
              <dd className="mt-1 text-sm font-bold text-[var(--fg)]">{tour.durationLabel}</dd>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
              <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                Route
              </dt>
              <dd className="mt-1 text-sm font-bold text-[var(--fg)]">{tour.startEnd}</dd>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
              <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                Ages
              </dt>
              <dd className="mt-1 text-sm font-bold text-[var(--fg)]">{tour.ageRange}</dd>
            </div>
          </dl>

          {/* Highlights */}
          {tour.highlights.length > 0 && (
            <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-xs" aria-labelledby="highlights">
              <h2 id="highlights" className="font-display text-xl font-black text-[var(--fg)]">
                Highlights
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm leading-relaxed text-[var(--fg-muted)] sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-[var(--secondary)]" aria-hidden="true">✓</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Itinerary */}
          {tour.itinerary.length > 0 && (
            <section className="space-y-4" aria-labelledby="the-day">
              <h2 id="the-day" className="font-display text-2xl font-black text-[var(--fg)]">
                Itinerary
              </h2>
              <ol className="space-y-3">
                {tour.itinerary.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-5 shadow-xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-soft)] font-mono text-xs font-bold text-[var(--secondary)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Included & Optional Extras */}
          <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-xs" aria-labelledby="included">
            <h2 id="included" className="font-display text-xl font-black text-[var(--fg)]">
              What&apos;s Included
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <ul className="space-y-2 text-sm text-[var(--fg-muted)]">
                {tour.included.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <span className="text-[var(--secondary)]" aria-hidden="true">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              {tour.optionalUpgrades && tour.optionalUpgrades.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                    Optional extras
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[var(--fg-muted)]">
                    {tour.optionalUpgrades.map((x) => (
                      <li key={x} className="flex items-start gap-2">
                        <span className="text-[var(--fg-dim)]" aria-hidden="true">+</span>
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Pickup & Important Notes */}
          <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6" aria-labelledby="good-to-know">
            <h2 id="good-to-know" className="font-display text-xl font-black text-[var(--fg)]">
              Pickup &amp; Practical Notes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg)]">{tour.pickup}</p>
            {tour.importantInfo && tour.importantInfo.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[var(--fg-muted)]">
                {tour.importantInfo.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right 5 Cols Sticky Sidebar */}
        <aside className="mt-10 lg:sticky lg:top-28 lg:col-span-5 lg:mt-0" aria-label="Book or enquire about this tour">
          <div className="space-y-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-md sm:p-7">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--secondary)]">
                {isPoa ? "Custom Day Tour" : "From"}
              </p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-black tabular-nums text-[var(--accent)]">
                  {isPoa ? "Tailored Quote" : formatNZD(tour.priceFromCents)}
                </span>
                {!isPoa && <span className="text-sm text-[var(--fg-muted)]">/ person</span>}
              </p>
            </div>

            {!isPoa && (
              <div>
                {tour.priceOptions.length > 0 && (
                  <dl className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
                    {tour.priceOptions.map((po) => (
                      <div key={po.key} className="flex items-center justify-between py-2.5 text-sm">
                        <dt className="text-[var(--fg-muted)]">{po.label}</dt>
                        <dd className="font-mono font-bold tabular-nums text-[var(--fg)]">
                          {formatNZD(po.priceCents)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                <CurrencyConverter priceFromCents={tour.priceFromCents} rates={settings.currencyRates} />
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <Link href={actionHref} className="anz-btn anz-btn-solid min-h-12 w-full">
                {actionLabel}
              </Link>
              <Link href="/contact" className="anz-btn anz-btn-ghost min-h-11 w-full">
                Ask a specialist
              </Link>
            </div>

            <ul className="space-y-2 border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[var(--fg-muted)]">
              <li className="flex items-start gap-2">
                <span className="text-[var(--secondary)]" aria-hidden="true">✓</span>
                <span>
                  {isPoa
                    ? "Customised to your dates, pickup point, and group size."
                    : "Full refund when cancelled more than 72 hours before departure."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--secondary)]" aria-hidden="true">✓</span>
                <span>{isPoa ? "Quoted clearly in New Zealand dollars." : "Charged clearly in NZD with no hidden booking fee."}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Related Tours */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[var(--line)] bg-[var(--bg-soft)] py-16" aria-labelledby="related">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="mb-8 flex items-baseline justify-between gap-4">
              <div>
                <span className="eyebrow">Explore more</span>
                <h2 id="related" className="h-l mt-1 text-[var(--fg)]">
                  More days like this
                </h2>
              </div>
              <Link href="/tours" className="text-sm font-bold text-[var(--secondary)] hover:text-[var(--accent)]">
                All tours →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Price Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-[var(--line)] bg-[var(--bg-paper)] px-5 py-3 shadow-lg lg:hidden">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
            {isPoa ? "Tailored quote" : "From"}
          </p>
          <strong className="font-display text-lg font-black tabular-nums text-[var(--fg)]">
            {isPoa ? "Price on request" : formatNZD(tour.priceFromCents)}
          </strong>
        </div>
        <Link href={actionHref} className="anz-btn anz-btn-solid shrink-0 px-6">
          {isPoa ? "Request quote" : "Check dates"}
        </Link>
      </div>
    </div>
  );
}
