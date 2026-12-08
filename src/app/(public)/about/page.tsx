import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { EditorialSection, editorial } from "@/components/EditorialSection";
import { getSiteSettings } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const description = `${s.name} is a New Zealand-based travel specialist planning tailored itineraries and small-group day tours across both islands.`;
  return {
    title: "About Us",
    description,
    alternates: { canonical: `${SITE_URL}/about` },
    openGraph: {
      title: `About ${s.name} — New Zealand Travel Specialist`,
      description,
      url: `${SITE_URL}/about`,
      images: [{ url: "/images/brand/Hero-Ocean-Alps.jpg", width: 1200, height: 630, alt: `About ${s.name}` }],
    },
  };
}

export default async function AboutPage() {
  const site = await getSiteSettings();
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about`,
    url: `${SITE_URL}/about`,
    name: `About ${site.name}`,
    description: site.description,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgLd) }} />
      <PageHero
        plain
        eyebrow="Our Story"
        title="About Kiwi Globe Tours"
        subtitle="We run small-group and private day trips across Aotearoa New Zealand."
      />
      <div className={editorial.wrap}>
        <EditorialSection number={1} label="Our tours" title="A day with a local guide" id="who">
          <div className={editorial.prose}>
            <p>Our Canterbury routes take in the bays around Akaroa, the vineyards of Waipara and the alpine road through Arthur’s Pass. We work with local drivers and activity operators along the way.</p>
            <p>Join a scheduled departure or ask for a private trip. If you need to meet a ship or catch a flight, tell us your return time before booking.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/tours" className="anz-btn anz-btn-solid">
                Browse Day Tours
              </Link>
              <Link href="/contact" className="anz-btn anz-btn-ghost">
                Contact our team
              </Link>
            </div>
          </div>
        </EditorialSection>
      </div>
    </>
  );
}
