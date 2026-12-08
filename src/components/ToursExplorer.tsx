"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { type Tour } from "@/data/tours";
import { TourCard } from "@/components/TourCard";

const PAGE = 12;

const priceBands = [
  { key: "all", label: "All prices", test: () => true },
  { key: "u200", label: "Under $200", test: (c: number) => c > 0 && c < 20000 },
  { key: "200-350", label: "$200–$350", test: (c: number) => c >= 20000 && c <= 35000 },
  { key: "350p", label: "$350+", test: (c: number) => c > 35000 },
  { key: "poa", label: "Tailored / Enquiry", test: (c: number) => c <= 0 },
];

const formatOptions = [
  { key: "all", label: "All NZ Tours" },
  { key: "day-tours", label: "Day Excursions" },
  { key: "transfers", label: "Scenic Transfers" },
] as const;

export function ToursExplorer({ tours }: { tours: Tour[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const format = formatOptions.some((f) => f.key === params.get("format")) ? params.get("format")! : "all";
  const destination = params.get("destination") ?? "all";
  const duration = params.get("duration") ?? "all";
  const type = params.get("type") ?? "all";
  const query = params.get("q") ?? "";
  const price = priceBands.some((b) => b.key === params.get("price")) ? params.get("price")! : "all";
  const [count, setCount] = useState(PAGE);

  useEffect(() => {
    setCount(PAGE);
  }, [params]);

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    if (key === "format") next.delete("duration");
    const qs = next.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
    setCount(PAGE);
  }

  const setFormat = (value: string) => setFilter("format", value);
  const setDestination = (value: string) => setFilter("destination", value);
  const setQuery = (value: string) => setFilter("q", value);
  const setPrice = (value: string) => setFilter("price", value);

  const dayTourCount = useMemo(
    () => tours.filter((t) => t.durationLabel !== "One way").length,
    [tours],
  );
  const transferCount = tours.length - dayTourCount;

  const allDestinations = useMemo(
    () => Array.from(new Set(tours.map((t) => t.destination))).sort(),
    [tours],
  );

  const filtered = useMemo(() => {
    const band = priceBands.find((b) => b.key === price)!;
    const q = query.trim().toLowerCase();
    return tours
      .filter(
        (t) =>
          (format === "all" ||
            (format === "day-tours" && t.durationLabel !== "One way") ||
            (format === "transfers" && t.durationLabel === "One way")) &&
          (!q || `${t.title} ${t.destination} ${t.startEnd} ${t.summary}`.toLowerCase().includes(q)) &&
          (destination === "all" || t.destination.toLowerCase().includes(destination.toLowerCase())) &&
          (duration === "all" || t.durationLabel === duration) &&
          (type === "all" || t.category === type) &&
          band.test(t.priceFromCents),
      )
      .sort((a, b) => Number(a.durationLabel === "One way") - Number(b.durationLabel === "One way"));
  }, [tours, format, destination, duration, type, price, query]);

  const visible = filtered.slice(0, count);

  const inputClass =
    "min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--bg-paper)] px-4 py-2.5 text-base sm:text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] transition hover:border-[var(--secondary)] focus:border-[var(--secondary)] focus:outline-none";

  return (
    <div>
      {/* Pill filter bar + mono tour counter */}
      <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Journey format">
          {formatOptions.map((opt) => {
            const itemCount =
              opt.key === "all" ? tours.length : opt.key === "day-tours" ? dayTourCount : transferCount;
            const active = format === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFormat(opt.key)}
                className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-xs"
                    : "border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--fg-muted)] hover:border-[var(--secondary)] hover:text-[var(--fg)]"
                }`}
              >
                {opt.label} ({itemCount})
              </button>
            );
          })}
        </div>

        <p role="status" className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
          Showing {filtered.length} tour{filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      {/* Search + select filters */}
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-6">
          <label htmlFor="tour-search" className="sr-only">
            Search day tours or scenic transfers
          </label>
          <input
            id="tour-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCount(PAGE);
            }}
            placeholder="Search by city, destination, or route (e.g. Milford, Hobbiton, Tekapo)"
            className={inputClass}
          />
        </div>
        <div className="md:col-span-3">
          <select
            aria-label="Destination"
            className={inputClass}
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              setCount(PAGE);
            }}
          >
            <option value="all">All destinations</option>
            {allDestinations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            aria-label="Price range"
            className={inputClass}
            value={price}
            onChange={(e) => {
              setPrice(e.target.value);
              setCount(PAGE);
            }}
          >
            {priceBands.map((b) => (
              <option key={b.key} value={b.key}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-12 text-center shadow-sm">
          <p className="font-display text-2xl font-bold text-[var(--fg)]">
            {tours.length === 0 ? "No departures are listed right now." : "No tours match your filters."}
          </p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            {tours.length === 0
              ? "Get in touch and we can help you find or tailor a day out."
              : "Try another destination or clear your filters to see all tours."}
          </p>
          {tours.length === 0 ? (
            <Link href="/contact" className="anz-btn anz-btn-solid mt-5">
              Enquire about a trip
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                window.history.replaceState(null, "", pathname);
                setCount(PAGE);
              }}
              className="anz-btn anz-btn-solid mt-5"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((t) => (
            <TourCard key={t.slug} tour={t} />
          ))}
        </div>
      )}

      {count < filtered.length && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setCount((c) => c + PAGE)}
            className="anz-btn anz-btn-ghost px-8"
          >
            Load more ({filtered.length - count} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
