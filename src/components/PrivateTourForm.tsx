"use client";

import { useState } from "react";

const TOUR_OPTIONS = [
  "North Island Tailor-Made Journey",
  "South Island Alpine & Milford Journey",
  "Combined Two-Island Itinerary",
  "Milford Sound & Fiordland Day Tour",
  "Hobbiton, Waitomo & Rotorua",
  "Aoraki / Mount Cook & Lake Tekapo",
  "Private Chauffeur / Driver-Guide",
  "Self-Drive Holiday Planning",
];

export function PrivateTourForm({ preselectedTour }: { preselectedTour?: string } = {}) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    groupSize: "",
    preferredDates: "",
    message: preselectedTour ? `Interested in: ${preselectedTour}\n` : "",
  });
  const [selectedTours, setSelectedTours] = useState<string[]>(
    preselectedTour
      ? preselectedTour.toLowerCase().includes("self")
        ? ["Self-Drive Holiday Planning"]
        : ["North Island Tailor-Made Journey"]
      : [],
  );
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleTour(t: string) {
    setSelectedTours((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  }

  const field =
    "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-base sm:text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--secondary)] focus:outline-none";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedTours.length === 0) {
      setError("Please select at least one option of interest.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact/private-tour", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          groupSize: Number(form.groupSize) || 1,
          tours: preselectedTour ? [preselectedTour, ...selectedTours] : selectedTours,
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        setError(d.error || "Could not send enquiry. Please try again.");
      } else {
        setDone(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-[var(--secondary)] bg-[var(--bg-soft)] p-8 text-center">
        <p className="mb-3 text-3xl text-[var(--accent)]">✓</p>
        <h3 className="font-display text-2xl text-[var(--fg)]">Enquiry received</h3>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">
          Thank you, {form.fullName}. Our New Zealand team will be in touch within one business day with a
          personalised itinerary and quote.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">
            Full name <span className="text-red-400">*</span>
          </label>
          <input
            className={field}
            required
            aria-label="Full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">
            Email <span className="text-red-400">*</span>
          </label>
          <input
            className={field}
            type="email"
            required
            aria-label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">
            Phone / WhatsApp
          </label>
          <input
            className={field}
            aria-label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+64 27 000 0000"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">
            Group size <span className="text-red-400">*</span>
          </label>
          <input
            className={field}
            type="number"
            min="1"
            max="500"
            required
            aria-label="Group size"
            value={form.groupSize}
            onChange={(e) => setForm({ ...form, groupSize: e.target.value })}
            placeholder="e.g. 4"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[var(--fg)]">
          Journeys &amp; interests <span className="text-red-400">*</span>
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {TOUR_OPTIONS.map((t) => (
            <label
              key={t}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg-paper)] px-4 py-3 text-sm text-[var(--fg)] transition hover:border-[var(--secondary)]"
            >
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--accent)]"
                checked={selectedTours.includes(t)}
                onChange={() => toggleTour(t)}
              />
              {t}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">
          Preferred dates
        </label>
        <input
          className={field}
          aria-label="Preferred dates"
          value={form.preferredDates}
          onChange={(e) => setForm({ ...form, preferredDates: e.target.value })}
          placeholder="e.g. 24 October or the following weekend"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">
          Tell us more
        </label>
        <textarea
          className={field}
          rows={4}
          aria-label="Tell us more"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Pickup location, places to visit and return time."
        />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="anz-btn anz-btn-solid w-full justify-center disabled:opacity-50"
      >
        {submitting ? "Sending enquiry…" : "Send tailored quote enquiry"}
      </button>
    </form>
  );
}
