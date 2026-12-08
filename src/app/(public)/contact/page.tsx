import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { getSiteSettings } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Kiwi Globe Tours. Enquire about New Zealand day tours, private driver itineraries, or existing bookings.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact Kiwi Globe Tours",
    description: "Enquire about New Zealand day tours, or private tours.",
    url: `${SITE_URL}/contact`,
  },
};

export default async function ContactPage() {
  const site = await getSiteSettings();
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact`,
    url: `${SITE_URL}/contact`,
    name: `Contact ${site.name}`,
    description: `Get in touch with ${site.name} about New Zealand day tours, custom packages, or existing bookings.`,
    mainEntity: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "customer service",
        areaServed: "NZ",
        availableLanguage: "English",
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactLd) }} />
      <PageHero
        plain
        eyebrow="Direct Support"
        title="Contact us"
        subtitle="Include your booking reference and departure date when asking about an existing reservation."
      />
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-sm sm:p-8">
          <h2 className="h-m text-[var(--fg)]">Send a message</h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Include your booking reference if asking about an existing reservation.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6 sm:p-8">
            <h3 className="eyebrow">Direct Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--fg-muted)]">
              <li>
                <span className="block text-xs font-bold uppercase tracking-wider text-[var(--fg-dim)]">Phone</span>
                <a href={site.phoneHref} className="mt-0.5 inline-block font-mono text-base font-bold text-[var(--secondary)] hover:underline">
                  {site.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs font-bold uppercase tracking-wider text-[var(--fg-dim)]">Email</span>
                <a href={`mailto:${site.email}`} className="mt-0.5 inline-block text-base font-bold text-[var(--secondary)] hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-xs sm:p-8">
            <h3 className="font-display text-lg font-bold text-[var(--fg)]">Custom or multi-day routes</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              Planning a custom group vehicle or multi-day North &amp; South Island itinerary?
            </p>
            <Link href="/private-tours" className="anz-btn anz-btn-ghost mt-4">
              Request a private quote →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
