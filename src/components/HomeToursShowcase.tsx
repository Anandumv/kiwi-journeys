import Link from "next/link";
import type { Tour } from "@/data/tours";
import { TourCard } from "@/components/TourCard";

export function HomeToursShowcase({ tours }: { tours: Tour[] }) {
  const isOneWay = (t: Tour) => t.durationLabel.toLowerCase() === "one way";
  const featured = [...tours]
    .sort((a, b) => {
      const ow = Number(isOneWay(a)) - Number(isOneWay(b));
      if (ow !== 0) return ow;
      const feat = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (feat !== 0) return feat;
      return Number(b.priceFromCents > 0) - Number(a.priceFromCents > 0);
    })
    .slice(0, 6);

  if (featured.length === 0) return null;

  return (
    <section
      className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20"
      aria-labelledby="featured-tours-heading"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">Curated itineraries</span>
          <h2 className="h-l mt-1.5 text-[var(--fg)]" id="featured-tours-heading">
            Signature New Zealand Tours
          </h2>
        </div>
        <Link
          href="/tours"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--secondary)] transition-colors hover:text-[var(--accent)]"
        >
          View all {tours.length} tours
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((tour) => (
          <TourCard key={tour.slug} tour={tour} />
        ))}
      </div>
    </section>
  );
}
