import Link from "next/link";
import { ViewTransition } from "react";
import Image from "next/image";
import { type Tour } from "@/data/tours";
import { formatNZD } from "@/lib/money";

export function TourCard({ tour }: { tour: Tour }) {
  const isPoa = tour.priceFromCents <= 0;
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--secondary)]/60 hover:shadow-md"
    >
      <ViewTransition name={`tour-photo-${tour.slug}`} share="morph">
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
          <Image
            src={tour.heroImage}
            alt={tour.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </ViewTransition>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--secondary)]">
            {tour.durationLabel === "One way"
              ? `Transfer · ${tour.destination}`
              : `${tour.durationLabel} · ${tour.destination}`}
          </span>
          <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[var(--fg)]">
            {isPoa ? "POA" : formatNZD(tour.priceFromCents)}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--secondary)]">
          {tour.title}
        </h3>

        {tour.summary && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--fg-muted)]">
            {tour.summary}
          </p>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--bg-soft)]/70 px-5 py-3 text-xs font-bold">
        <span className="truncate font-mono text-[var(--fg-muted)]">{tour.startEnd}</span>
        <span className="shrink-0 text-[var(--secondary)] transition-transform group-hover:translate-x-0.5">
          View itinerary →
        </span>
      </div>
    </Link>
  );
}
