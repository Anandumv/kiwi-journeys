"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-base sm:text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--secondary)] focus:outline-none";

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-[var(--secondary)] bg-[var(--bg-soft)] p-8 text-center">
        <p className="font-display text-2xl text-[var(--fg)]">
          Thanks — we&apos;ve received your message.
        </p>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">Our team will be in touch within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" aria-label="Your name" required placeholder="Your name" className={field} />
        <input name="email" aria-label="Email address" type="email" required placeholder="Email address" className={field} />
      </div>
      <input name="subject" aria-label="Subject" placeholder="Subject (e.g. custom tour or itinerary enquiry)" className={field} />
      <textarea name="message" aria-label="Your message" required rows={5} placeholder="Tell us your travel dates, group size, and what you'd like to see." className={field} />
      <button
        type="submit"
        disabled={status === "sending"}
        className="anz-btn anz-btn-solid disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          Something went wrong. Please email us directly.
        </p>
      )}
    </form>
  );
}
