import { cookies } from "next/headers";
import { BOOKING_VIEW_COOKIE, verifyBookingAccess } from "@/lib/bookingAccess";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatNZD } from "@/lib/money";
import { dateLabel, timeLabel } from "@/lib/time";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Booking details", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function ConfirmationPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  const token = (await cookies()).get(BOOKING_VIEW_COOKIE)?.value;
  if (!token || !(await verifyBookingAccess(token, reference))) redirect("/booking/lookup");
  const [booking, site] = await Promise.all([
    prisma.booking.findUnique({
      where: { reference },
      include: { items: true, session: { include: { tour: true } }, customer: true },
    }),
    getSiteSettings(),
  ]);
  if (!booking) notFound();

  return (
    <div className="mx-auto max-w-2xl px-6 py-14 lg:py-16">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-md sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--bg-soft)] text-xl font-bold text-[var(--secondary)]">✓</div>
          <div>
            <h1 className="font-display text-2xl font-black text-[var(--fg)] sm:text-3xl">
              {booking.status === "CONFIRMED" ? "Booking confirmed" : booking.status === "REFUNDED" ? "Booking refunded" : "Booking cancelled"}
            </h1>
            <p className="text-sm text-[var(--fg-muted)]">
              Reference <span className="font-mono font-bold text-[var(--secondary)]">{booking.reference}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-1 rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
          <h2 className="font-display text-lg font-bold text-[var(--fg)]">{booking.session.tour.title}</h2>
          <p className="font-mono text-xs text-[var(--fg-muted)]">{dateLabel(booking.session.startsAtUtc)}</p>
          <p className="font-mono text-xs text-[var(--fg-muted)]">Departs {timeLabel(booking.session.startsAtUtc)} (NZ time)</p>
        </div>

        <div className="mt-6 space-y-2 border-t border-[var(--line)] pt-5">
          {booking.items.map((it) => (
            <div key={it.id} className="flex justify-between text-sm">
              <span className="text-[var(--fg-muted)]">{it.qty} × {it.label}</span>
              <span className="font-mono font-bold tabular-nums text-[var(--fg)]">{formatNZD(it.unitPriceCents * it.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-[var(--line)] pt-3 text-lg font-black text-[var(--fg)]">
            <span>Total paid</span><span className="font-mono tabular-nums">{formatNZD(booking.totalCents)}</span>
          </div>
        </div>

        {booking.status === "REFUNDED" && (
          <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">This booking has been refunded.</p>
        )}

        <div className="mt-6 rounded-xl bg-[var(--bg-soft)] p-4 text-sm text-[var(--fg-muted)]">
          Keep your booking reference for your records. Questions? Call us at{" "}
          <a href={site.phoneHref} className="font-mono font-bold text-[var(--secondary)] hover:underline">{site.phone}</a>.
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/tours" className="anz-btn anz-btn-solid">
            Browse more tours
          </Link>
          <Link href="/account/login" className="anz-btn anz-btn-ghost">
            View my bookings
          </Link>
        </div>
        <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)]/70 p-5 text-sm">
          <p className="font-bold text-[var(--fg)]">Personalise your experience</p>
          <p className="mt-1 text-[var(--fg-muted)]">Save your travel preferences and manage all your bookings in one place.</p>
          <Link href="/account/login" className="mt-2 inline-block font-bold text-[var(--secondary)] hover:underline">Set up your account →</Link>
        </div>
      </div>
    </div>
  );
}
