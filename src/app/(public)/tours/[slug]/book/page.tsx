import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getTour } from "@/lib/content";
import { BookingWidget } from "@/components/BookingWidget";
import { formatNZD } from "@/lib/money";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTour(slug);
  return { title: tour ? `Book — ${tour.title}` : "Book", robots: { index: false, follow: false } };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await getTour(slug);
  if (!content) notFound();
  if (content.priceFromCents <= 0) {
    redirect(`/private-tours?tour=${encodeURIComponent(content.title)}`);
  }

  let priceOptions = content.priceOptions.map((p) => ({
    id: p.key,
    key: p.key,
    label: p.label,
    priceCents: p.priceCents,
    seatsPerUnit: p.seatsPerUnit,
  }));
  let tourId: string | null = null;
  try {
    const tour = await prisma.tour.findUnique({
      where: { slug },
      include: { priceOptions: { orderBy: { sortOrder: "asc" } } },
    });
    if (tour) {
      tourId = tour.id;
      priceOptions = tour.priceOptions.map((p) => ({
        id: p.id,
        key: p.key,
        label: p.label,
        priceCents: p.priceCents,
        seatsPerUnit: p.seatsPerUnit,
      }));
    }
  } catch {
    /* no DB — keep static fallback options */
  }

  return (
    <div className="bg-[var(--bg)] text-[var(--fg)]">
      <section className="border-b border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-6 py-8 lg:px-10 md:grid-cols-[minmax(0,1fr)_260px] md:items-end md:py-10">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--secondary)]"
            >
              <Link href="/tours" className="hover:underline">Tours</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/tours/${slug}`} className="hover:underline">{content.title}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--fg-muted)]">Book</span>
            </nav>
            <h1 className="h-l mt-4 text-[var(--fg)]">
              Choose your day
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)]">
              {content.title} · {content.durationLabel} · {content.startEnd}. Pick a date, then a departure time and your guests.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-[var(--fg)]" aria-label="Booking terms">
              <li><span className="font-mono text-[var(--secondary)]">From {formatNZD(content.priceFromCents)}</span> per person</li>
              <li>Full refund 72+ hours before</li>
              <li>Secure card payment</li>
            </ul>
          </div>
          {content.heroImage && (
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--line)] shadow-sm md:block">
              <Image src={content.heroImage} alt="" fill sizes="260px" className="object-cover" priority />
            </div>
          )}
        </div>
      </section>
      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
        <BookingWidget slug={slug} title={content.title} priceOptions={priceOptions} tourId={tourId} />
        <p className="mt-8 border-t border-[var(--line)] pt-5 text-sm text-[var(--fg-muted)]">
          Full refund when cancelled more than 72 hours before departure. Prices in NZD.{" "}
          <Link href="/contact" className="font-semibold text-[var(--accent)] underline underline-offset-4">
            Questions? Contact us
          </Link>
        </p>
      </div>
    </div>
  );
}
