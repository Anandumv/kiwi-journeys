"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function SurveyPage() {
  const { ref } = useParams<{ ref: string }>();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [wouldReturn, setWouldReturn] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating) { setError("Please select a star rating."); return; }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/survey/${ref}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, wouldReturn: wouldReturn ?? true, feedback }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || "Could not submit. Please try again.");
      else setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-normal text-[var(--fg)]">Thank you for your feedback</h1>
        <p className="mt-3 text-sm text-foreground/75">
          {rating >= 5
            ? "We appreciate you taking a moment to rate your day. We will send a link if you would like to share a brief public review."
            : "Your feedback helps us improve. We appreciate you taking the time."}
        </p>
        <Link href="/tours" className="mt-6 inline-block text-sm font-semibold text-[var(--accent)] hover:underline">
          Browse more tours
        </Link>
      </div>
    );
  }

  const display = hovered || rating;

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-normal text-[var(--fg)]">How was your tour?</h1>
      <p className="mt-2 text-sm text-foreground/75">
        Your feedback takes less than a minute and helps us and other travellers.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-6">
        {/* Star rating */}
        <div>
          <p className="mb-3 text-sm font-medium text-foreground">Overall rating</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                onMouseEnter={() => setHovered(n)}
                onMouseLeave={() => setHovered(0)}
                className={`text-4xl transition-colors ${
                  n <= display ? "text-[var(--accent)]" : "text-[var(--fg-dim)] opacity-45"
                }`}
                aria-label={`${n} star${n !== 1 ? "s" : ""}`}
              >
                ★
              </button>
            ))}
          </div>
          {display > 0 && (
            <p className="mt-2 text-sm text-foreground/75">
              {["", "Poor", "Fair", "Good", "Great", "Excellent"][display]}
            </p>
          )}
        </div>

        {/* Would return */}
        <div>
          <p className="mb-3 text-sm font-medium text-foreground">Would you book with us again?</p>
          <div className="flex gap-3">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                onClick={() => setWouldReturn(v)}
                className={`rounded-[2px] border px-5 py-2 text-sm font-medium transition ${
                  wouldReturn === v
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "border-[var(--line)] text-[var(--fg-muted)] hover:border-[var(--accent)]"
                }`}
              >
                {v ? "Yes, I would" : "Probably not"}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Tell us more <span className="font-normal text-foreground/75">(optional)</span>
          </label>
          <textarea
            className="w-full rounded-[2px] border border-[var(--line)] bg-[var(--card-bg)] px-3 py-2.5 text-base sm:text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            rows={4}
            placeholder="What was the highlight of your day? Any suggestions for improvement?"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting || !rating}
          className="anz-btn anz-btn-solid w-full justify-center disabled:opacity-50"
        >
          {submitting ? "Submitting…" : "Submit feedback"}
        </button>
      </form>
    </div>
  );
}
