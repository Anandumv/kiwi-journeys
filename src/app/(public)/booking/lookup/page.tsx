"use client";

import { TaskShell } from "@/components/TaskShell";
import { useState } from "react";
import Link from "next/link";
import { formatNZD } from "@/lib/money";

type BookingResult = {
  reference: string;
  status: string;
  seats: number;
  totalCents: number;
  tourTitle: string;
  tourSlug: string;
  startsAtUtc: string;
};

const STATUS_LABEL: Record<string, { label: string; className: string }> = {
  CONFIRMED: { label: "Confirmed", className: "border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--fg)]" },
  CANCELLED: { label: "Cancelled", className: "border border-[var(--line)] bg-[var(--bg)] text-[var(--fg-muted)]" },
  REFUNDED: { label: "Refunded", className: "border border-amber-300 bg-amber-50 text-amber-800" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-NZ", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Pacific/Auckland",
  });
}

export default function LookupPage() {
  const [email, setEmail] = useState("");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/bookings/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), reference: reference.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const field = "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-base sm:text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--secondary)] focus:outline-none";

  return (
    <TaskShell eyebrow="Your booking" title="Find my booking" intro="Enter the email address you booked with and your booking reference (for example KJ-AB1234).">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="lookup-email" className="mb-1.5 block text-sm font-medium text-foreground">Email address</label>
          <input
            id="lookup-email"
            className={field}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="lookup-reference" className="mb-1.5 block text-sm font-medium text-foreground">Booking reference</label>
          <input
            id="lookup-reference"
            className={field}
            placeholder="KJ-XXXXXX"
            value={reference}
            onChange={(e) => setReference(e.target.value.toUpperCase())}
            required
          />
        </div>
        {error && (
          <p role="alert" className="border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="anz-btn anz-btn-solid min-h-12 w-full justify-center disabled:opacity-50"
        >
          {loading ? "Searching…" : "Find booking"}
        </button>
      </form>

      {result && (
        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Booking found</p>
            {STATUS_LABEL[result.status] && (
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_LABEL[result.status].className}`}>
                {STATUS_LABEL[result.status].label}
              </span>
            )}
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-[var(--fg)]">{result.tourTitle}</h2>
          <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">{formatDate(result.startsAtUtc)}</p>
          <div className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--fg-muted)]">Reference</span>
              <span className="font-mono font-bold text-[var(--fg)]">{result.reference}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--fg-muted)]">Guests</span>
              <span className="font-mono font-bold text-[var(--fg)]">{result.seats}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--fg-muted)]">Total paid</span>
              <span className="font-mono font-bold text-[var(--fg)]">{formatNZD(result.totalCents)}</span>
            </div>
          </div>
          <Link
            href={`/booking/${result.reference}`}
            className="anz-btn anz-btn-solid mt-5 w-full justify-center"
          >
            View full booking
          </Link>
        </div>
      )}

      <p className="mt-8 text-center text-xs text-foreground/75">
        Can&apos;t find your booking?{" "}
        <Link href="/contact" className="text-[var(--accent)] underline">Contact us</Link> and we&apos;ll help.
      </p>
    </TaskShell>
  );
}
