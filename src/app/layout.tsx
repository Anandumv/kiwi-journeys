import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import { Lato, Source_Code_Pro } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { getSiteSettings } from "@/lib/content";

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const ogImage = s.heroImage || "/images/brand/hero-aotearoa.jpg";
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.name} — ${s.tagline}`, template: `%s | ${s.name}` },
    description: s.description,
    keywords: [
      "New Zealand day tours",
      "New Zealand travel packages",
      "North Island tours",
      "South Island tours",
      "Queenstown tours",
      "Auckland day trips",
      "Christchurch day trips",
      "Milford Sound tours",
      "Hobbiton and Rotorua tours",
      "Aoraki Mount Cook tours",
      "Lake Tekapo tours",
      "tailor-made New Zealand holidays",
    ],
    authors: [{ name: s.name, url: SITE_URL }],
    creator: s.name,
    publisher: s.name,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: `${s.name} — ${s.tagline}`,
      description: s.description,
      type: "website",
      siteName: s.name,
      url: SITE_URL,
      locale: "en_NZ",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${s.name} — New Zealand Tours & Travel Packages` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.name} — ${s.tagline}`,
      description: s.description,
      images: [ogImage],
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const s = await getSiteSettings();
  const abs = (p?: string | null) => (p ? (p.startsWith("http") ? p : `${SITE_URL}${p}`) : undefined);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: s.name,
    url: SITE_URL,
    description: s.description,
    image: abs(s.heroImage),
    logo: { "@type": "ImageObject", url: abs(s.logoImage) ?? `${SITE_URL}/images/brand/Kiwi-Globe-Tours-NZ-resized.png` },
    telephone: s.phone,
    email: s.email,
    priceRange: "NZD $$",
    currenciesAccepted: "NZD",
    paymentAccepted: "Credit Card",
    areaServed: [
      { "@type": "Country", name: "New Zealand" },
      { "@type": "State", name: "Canterbury", addressCountry: "NZ" },
      { "@type": "State", name: "Otago", addressCountry: "NZ" },
      { "@type": "State", name: "Auckland", addressCountry: "NZ" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Christchurch",
      addressRegion: "Canterbury",
      postalCode: "8011",
      addressCountry: "NZ",
    },
    geo: { "@type": "GeoCoordinates", latitude: -43.5321, longitude: 172.6362 },
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "18:00",
    }],
    sameAs: Object.values(s.social ?? {}).filter((u) => Boolean(u) && u !== "#"),
  };

  const siteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: s.name,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/tours?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };

  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${lato.variable} ${sourceCodePro.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('kgt-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteLd) }} />
        {ga4Id && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4Id}')`}</Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
