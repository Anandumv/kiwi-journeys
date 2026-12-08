"use client";

import Link from "next/link";
import { useState } from "react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20" aria-labelledby="newsletter-heading">
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--line)] bg-[var(--bg-soft)] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <span className="eyebrow">Stay informed</span>
          <h2 id="newsletter-heading" className="h-l mt-1.5 text-[var(--fg)]">
            Seasonal departures & route updates
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--fg-muted)]">
            Receive new departure openings and seasonal travel notes straight to your inbox, or write directly to plan a bespoke route.
          </p>
        </div>

        <div className="lg:col-span-6">
          {state === "done" ? (
            <div
              role="status"
              className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-5 text-sm font-bold text-[var(--secondary)]"
            >
              Subscribed — we&apos;ll send seasonal updates and new departures as they open.
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="email"
                aria-label="Email for travel tips"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="min-h-12 flex-1 rounded-full border border-[var(--line)] bg-[var(--bg-paper)] px-5 py-3 text-base text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--secondary)] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                disabled={state === "loading"}
                className="anz-btn anz-btn-solid min-h-12 shrink-0 px-7 disabled:opacity-60"
              >
                {state === "loading" ? "Sending…" : "Subscribe"}
              </button>
            </form>
          )}
          {state === "error" && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-600">
              We couldn&apos;t subscribe you. Please try again.
            </p>
          )}
          <div className="mt-3 text-xs text-[var(--fg-muted)]">
            Prefer a direct conversation?{" "}
            <Link href="/contact" className="font-bold text-[var(--secondary)] underline underline-offset-4 hover:text-[var(--accent)]">
              Message our New Zealand team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
