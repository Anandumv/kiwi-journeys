"use client";

import { useState } from "react";

// Display-only approximate currency conversion. Charges are always in NZD.
// Rates come from site settings (editable in admin).
export function CurrencyConverter({
  priceFromCents,
  rates,
}: {
  priceFromCents: number;
  rates: Record<string, number>;
}) {
  const codes = Object.keys(rates).length ? Object.keys(rates) : ["NZD"];
  const [currency, setCurrency] = useState("NZD");
  const value = (priceFromCents / 100) * (rates[currency] ?? 1);
  return (
    <div className="mt-4 border-b border-[var(--line)] py-3">
      <div className="flex items-center justify-between">
        <label htmlFor="price-currency" className="text-xs font-medium text-[var(--fg-muted)]">Show price in</label>
        <select
          id="price-currency"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="min-h-9 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--fg)] focus:border-[var(--secondary)] focus:outline-none"
        >
          {codes.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {currency !== "NZD" && (
        <p className="mt-2 text-sm text-[var(--fg-muted)]">
          ≈ <span className="font-semibold text-[var(--accent)]">{new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 }).format(value)}</span>{" "}
          <span className="text-xs text-[var(--fg-muted)]">/ person (approx — charged in NZD)</span>
        </p>
      )}
    </div>
  );
}
