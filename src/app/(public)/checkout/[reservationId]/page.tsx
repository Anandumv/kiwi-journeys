import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { CheckoutForm } from "@/components/CheckoutForm";
import { formatNZD, gstSummary } from "@/lib/money";
import { timeLabel, dateLabel } from "@/lib/time";

export const metadata: Metadata = { title: "Checkout" };
export const dynamic = "force-dynamic";

type CartLine = { label: string; unitPriceCents: number; qty: number };

export default async function CheckoutPage({ params }: { params: Promise<{ reservationId: string }> }) {
  const { reservationId } = await params;

  const reservation = await prisma.reservation.findUnique({
    where: { id: reservationId },
    include: { session: { include: { tour: true } }, booking: true },
  });
  if (!reservation) notFound();

  // Already paid — send to confirmation.
  if (reservation.status === "CONVERTED" && reservation.booking) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-lg text-foreground">This booking is already confirmed.</p>
        <Link href={`/booking/${reservation.booking.reference}`} className="mt-4 inline-block font-semibold text-[var(--accent)] hover:underline">View confirmation</Link>
      </div>
    );
  }

  const gstGst = gstSummary(reservation.totalCents);
  const expired = reservation.status !== "HELD" || reservation.expiresAt <= new Date();
  if (expired) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Your seat hold has expired</h1>
        <p className="mt-3 text-foreground/75">Reservations are held for a limited time. Please choose your date and seats again.</p>
        <Link href={`/tours/${reservation.session.tour.slug}/book`} className="anz-btn anz-btn-solid mt-6">
          Start a new booking
        </Link>
      </div>
    );
  }

  const lines = (reservation.cartSnapshot as unknown as CartLine[]) ?? [];

  // Configuration / clientSecret.
  const stripeReady = isStripeConfigured();
  let clientSecret: string | null = null;
  if (stripeReady && reservation.stripePaymentIntentId) {
    try {
      const pi = await getStripe().paymentIntents.retrieve(reservation.stripePaymentIntentId);
      clientSecret = pi.client_secret;
    } catch {
      clientSecret = null;
    }
  }

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
      <span className="eyebrow">Secure Checkout</span>
      <h1 className="h-l mt-1 text-[var(--fg)]">Complete your booking</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        {/* Summary */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-md lg:sticky lg:top-28 lg:order-2">
          <span className="eyebrow">Summary</span>
          <h2 className="mt-1 font-display text-lg font-bold text-[var(--fg)]">{reservation.session.tour.title}</h2>
          <p className="mt-1.5 font-mono text-xs text-[var(--fg-muted)]">{dateLabel(reservation.session.startsAtUtc)}</p>
          <p className="font-mono text-xs text-[var(--fg-muted)]">Departs {timeLabel(reservation.session.startsAtUtc)} (NZ time)</p>
          <div className="mt-5 space-y-2 border-t border-[var(--line)] pt-4">
            {lines.map((l, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-[var(--fg-muted)]">{l.qty} × {l.label}</span>
                <span className="font-mono font-bold tabular-nums text-[var(--fg)]">{formatNZD(l.unitPriceCents * l.qty)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-[var(--line)] pt-4 text-lg font-black text-[var(--fg)]">
            <span>Total</span><span className="font-mono tabular-nums">{formatNZD(reservation.totalCents)}</span>
          </div>
          {/* GST is contained in the total shown above, never added to it. */}
          {gstGst && (
            <div className="mt-2 flex justify-between text-xs text-[var(--fg-muted)]">
              <span>Includes GST (15%)</span><span className="font-mono tabular-nums">{formatNZD(gstGst.gstCents)}</span>
            </div>
          )}
          <p className="mt-3 rounded-xl bg-[var(--bg-soft)] p-3 text-xs text-[var(--fg-muted)]">
            Charged in NZD. Seats held until {timeLabel(reservation.expiresAt)}.
          </p>
        </div>

        {/* Payment */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-sm sm:p-8 lg:order-1">
          <CheckoutForm
            reservationId={reservation.id}
            clientSecret={clientSecret}
            stripeReady={stripeReady}
            expiresAt={reservation.expiresAt.toISOString()}
            tourSlug={reservation.session.tour.slug}
            totalCents={reservation.totalCents}
          />
        </div>
      </div>
    </div>
  );
}
