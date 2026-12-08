import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentCustomer } from "@/lib/customerAuth";
import { prisma } from "@/lib/db";
import { formatNZD } from "@/lib/money";
import { dateLabel } from "@/lib/time";

export const metadata: Metadata = { title: "My Bookings" };
export const dynamic = "force-dynamic";

const STATUS: Record<string, { label: string; className: string }> = {
  CONFIRMED: { label: "Confirmed", className: "border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--fg)]" },
  CANCELLED: { label: "Cancelled", className: "border border-[var(--line)] bg-[var(--bg)] text-[var(--fg-muted)]" },
  REFUNDED: { label: "Refunded", className: "border border-amber-300 bg-amber-50 text-amber-800" },
};

export default async function MyBookingsPage() {
  const session = await getCurrentCustomer();
  if (!session) redirect("/account/login");

  const bookings = await prisma.booking.findMany({
    where: { customer: { email: session.email } },
    include: { session: { include: { tour: true } } },
    orderBy: { session: { startsAtUtc: "desc" } },
  });

  const now = new Date();
  const upcoming = bookings.filter((b) => b.session.startsAtUtc > now && b.status === "CONFIRMED");
  const past = bookings.filter((b) => b.session.startsAtUtc <= now || b.status !== "CONFIRMED");

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl font-normal text-[var(--fg)]">My bookings</h1>
          {session.name && <p className="mt-1 text-sm text-foreground/75">Signed in as {session.name}</p>}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/account/profile" className="text-sm font-medium text-[var(--accent)] hover:underline">
            Profile
          </Link>
          <form action="/api/account/logout" method="POST">
            <button type="submit" className="text-sm text-foreground/75 hover:text-foreground/80">
              Sign out
            </button>
          </form>
        </div>
      </div>

      {bookings.length === 0 && (
        <div className="mt-12 border border-dashed border-[var(--line)] py-16 text-center">
          <p className="text-foreground/75">No bookings found for {session.email}.</p>
          <Link href="/tours" className="mt-4 inline-block text-sm font-semibold text-[var(--accent)] hover:underline">
            Browse tours
          </Link>
        </div>
      )}

      {upcoming.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground/75">Upcoming</h2>
          <div className="mt-3 space-y-3">
            {upcoming.map((b) => (
              <BookingRow key={b.id} booking={b} />
            ))}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground/75">Past &amp; other</h2>
          <div className="mt-3 space-y-3">
            {past.map((b) => (
              <BookingRow key={b.id} booking={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function BookingRow({ booking }: {
  booking: {
    reference: string;
    status: string;
    seats: number;
    totalCents: number;
    session: { startsAtUtc: Date; tour: { title: string } };
  };
}) {
  const st = STATUS[booking.status] ?? { label: booking.status, className: "border border-[var(--line)] bg-[var(--bg)] text-[var(--fg-muted)]" };
  return (
    <Link
      href={`/account/bookings/${booking.reference}`}
      className="flex items-center justify-between border border-[var(--line)] bg-[var(--card-bg)] p-5 transition hover:border-[var(--accent)]"
    >
      <div>
        <p className="font-medium text-foreground">{booking.session.tour.title}</p>
        <p className="mt-0.5 text-sm text-foreground/75">{dateLabel(booking.session.startsAtUtc)}</p>
        <p className="mt-0.5 text-xs text-foreground/75">
          {booking.seats} guest{booking.seats !== 1 ? "s" : ""} · {booking.reference}
        </p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={`px-2.5 py-1 text-xs font-semibold ${st.className}`}>{st.label}</span>
        <span className="text-sm font-medium text-[var(--fg)]">{formatNZD(booking.totalCents)}</span>
      </div>
    </Link>
  );
}
