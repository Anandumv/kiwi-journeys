import type { Metadata } from "next";
import { serializeJsonLd } from "@/lib/json-ld";
import { PageHero } from "@/components/PageHero";
import { PrivateTourForm } from "@/components/PrivateTourForm";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Private & Custom New Zealand Tours",
  description:
    "Request a private day tour in New Zealand. Tailored dates, realistic pacing and upfront NZD quotes.",
  alternates: { canonical: `${SITE_URL}/private-tours` },
};

const WHY = [
  { title: "Pickup and return", body: "Include your hotel or port and the time you need to be back." },
  { title: "Walking and access", body: "Let us know about steps, walking distances or space for a mobility aid." },
  { title: "Stops", body: "Name the one place you most want to visit so we can allow time there." },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/private-tours#service`,
  name: "Private & Custom New Zealand Tours",
  description: "Tailor-made North & South Island New Zealand packages and private day tours.",
  url: `${SITE_URL}/private-tours`,
  provider: { "@id": `${SITE_URL}/#organization` },
  serviceType: "Private tour & custom package",
  areaServed: { "@type": "Country", name: "New Zealand" },
};

export default async function PrivateToursPage({
  searchParams,
}: {
  searchParams: Promise<{ tour?: string }>;
}) {
  const { tour } = await searchParams;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceLd) }} />
      <PageHero
        plain
        eyebrow="Tailored Vehicles & Routes"
        title="Private day trips & custom packages"
        subtitle="Tell us where you're staying and what you'd like to see. We'll suggest a realistic route and clear NZD quote."
      />

      <div className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-sm sm:p-8">
            <h2 className="h-m text-[var(--fg)]">Request a quote</h2>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Include your preferred dates and the number of travellers in your party.
            </p>
            <div className="mt-6">
              <PrivateTourForm preselectedTour={tour} />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="h-m text-[var(--fg)]">Helpful details to include</h2>
            <div className="space-y-3">
              {WHY.map((w) => (
                <div key={w.title} className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5">
                  <h3 className="font-display text-lg font-bold text-[var(--fg)]">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
