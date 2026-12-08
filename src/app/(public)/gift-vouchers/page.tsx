import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { GiftVoucherForm } from "@/components/GiftVoucherForm";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Gift Vouchers",
  description:
    "Give the gift of a New Zealand travel adventure. Kiwi Globe Tours gift vouchers are valid for one year and redeemable on any tour.",
  alternates: { canonical: `${SITE_URL}/gift-vouchers` },
  openGraph: {
    title: "Gift Vouchers — Kiwi Globe Tours",
    description: "Give the gift of a New Zealand adventure.",
    url: `${SITE_URL}/gift-vouchers`,
  },
};

const HOW_IT_WORKS = [
  { title: "Valid for 1 year", body: "The recipient has a year to choose a date." },
  { title: "Redeemable on any tour", body: "Apply on any Kiwi Globe Tours day tour — full or partial balance." },
  { title: "Delivery by email", body: "The code is sent by email after payment is confirmed." },
  { title: "Any amount from $50", body: "Choose a preset value or enter your own custom amount." },
];

export default function GiftVouchersPage() {
  return (
    <>
      <PageHero
        plain
        eyebrow="Gifts & Experiences"
        title="Gift Vouchers"
        subtitle="Valid for one year on any Kiwi Globe Tours journey across New Zealand."
      />
      <div className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-sm sm:p-8">
            <h2 className="h-m text-[var(--fg)]">Purchase a voucher</h2>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Your voucher code is sent by email after payment is confirmed.
            </p>
            <div className="mt-6">
              <GiftVoucherForm />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="h-m text-[var(--fg)]">How it works</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {HOW_IT_WORKS.map((f) => (
                  <div key={f.title} className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
                    <h3 className="font-bold text-[var(--fg)]">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-xs">
              <h3 className="font-bold text-[var(--fg)]">How to redeem</h3>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-[var(--fg-muted)]">
                <li>
                  <Link href="/tours" className="font-bold text-[var(--secondary)] underline underline-offset-4">
                    Browse day tours
                  </Link>{" "}
                  and choose a departure
                </li>
                <li>Select your date and guests, then proceed to checkout</li>
                <li>
                  Enter your code in the <strong>Gift voucher</strong> field at checkout
                </li>
                <li>The balance is deducted from your total automatically</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
