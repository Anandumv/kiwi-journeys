import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTours, getPosts, getTestimonials, getSiteSettings } from "@/lib/content";
import { CinematicHero } from "@/components/CinematicHero";
import { HomeToursShowcase } from "@/components/HomeToursShowcase";
import { NewsletterSignup } from "@/components/NewsletterSignup";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return {
    title: { absolute: `${s.name} — New Zealand Day Tours & Custom Journeys` },
    description: s.description,
    alternates: { canonical: SITE_URL },
    openGraph: {
      title: `${s.name} — New Zealand Day Tours & Custom Journeys`,
      description: s.description,
      url: SITE_URL,
      images: s.heroImage ? [{ url: s.heroImage, width: 1200, height: 630, alt: `${s.name} — New Zealand` }] : undefined,
    },
  };
}

export default async function HomePage() {
  const [tours, posts, testimonials, s] = await Promise.all([
    getTours(),
    getPosts(),
    getTestimonials(),
    getSiteSettings(),
  ]);

  const reviewsLd = testimonials.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Guest Reviews",
        itemListElement: testimonials.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Review",
            reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
            author: { "@type": "Person", name: t.name },
            reviewBody: t.text,
            itemReviewed: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      }
    : null;

  const destinationNames = [...new Set(tours.map((t) => t.destination))].sort();

  return (
    <>
      {reviewsLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(reviewsLd) }} />}

      <CinematicHero settings={s} destinations={destinationNames} />

      {tours.length > 0 ? (
        <HomeToursShowcase tours={tours} />
      ) : (
        <section className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-8 shadow-sm">
            <span className="eyebrow">Custom itineraries</span>
            <h2 className="h-l mt-2 text-[var(--fg)]">Tailored New Zealand departures</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
              Live scheduled day departures are currently being refreshed. Reach out directly for private vehicles, custom day routes, or multi-day packages across either island.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/private-tours" className="anz-btn anz-btn-solid">
                Enquire for a custom trip
              </Link>
              <Link href="/contact" className="anz-btn anz-btn-ghost">
                Contact our team
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Explore Split Section */}
      <section className="border-y border-[var(--line)] bg-[var(--bg-soft)]" aria-labelledby="explore-heading">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <span className="eyebrow">More ways to explore</span>
              <h2 id="explore-heading" className="h-l mt-1.5 text-[var(--fg)]">
                North & South Island Highlights
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
              From Auckland harbours, Waitomo caves, and Rotorua geothermal valleys to Aoraki / Mount Cook and Fiordland — travel at your pace across scenic regions.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {[
                { href: "/regions?island=north", label: "North Island" },
                { href: "/regions?island=south", label: "South Island" },
                { href: "/self-drive-tours", label: "Self-Drive Packages" },
                { href: "/tours/multi-day-tours", label: "Multi-Day Journeys" },
                { href: "/cruise-excursions", label: "Cruise Shore Excursions" },
                { href: "/private-tours", label: "Private Charters" },
              ].map((pill) => (
                <Link
                  key={pill.href}
                  href={pill.href}
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] bg-[var(--bg-paper)] px-4 py-2 text-xs font-bold text-[var(--fg)] transition-colors hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                href: "/regions?island=north",
                name: "North Island",
                local: "Te Ika-a-Māui",
                photo: "/images/brand/Viaduct.jpg",
              },
              {
                href: "/regions?island=south",
                name: "South Island",
                local: "Te Waipounamu",
                photo: "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
              },
            ].map((island) => (
              <Link
                key={island.href}
                href={island.href}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--line)] bg-[#001F34] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Image
                  src={island.photo}
                  alt={`${island.name} scenic highlight`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#001F34]/85 via-[#001F34]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#5ED7FF]">
                    {island.local}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-black text-white">
                    {island.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local Expertise & Field Notes / Guest Reviews Split */}
      <section className="mx-auto max-w-[1280px] px-6 pt-16 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="eyebrow">Local expertise</span>
              <h2 className="h-l mt-1.5 text-[var(--fg)]">
                Operated from New Zealand, year-round
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              Every route is planned around real road conditions, seasonal daylight, and flexible pacing — whether joining a small group or travelling in your own private vehicle.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
                <div className="font-mono text-2xl font-bold text-[var(--accent)]">100%</div>
                <div className="mt-1 text-xs font-medium text-[var(--fg-muted)]">New Zealand owned & operated</div>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
                <div className="font-mono text-2xl font-bold text-[var(--accent)]">
                  {tours.length > 0 ? `${tours.length}` : "80+"}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--fg-muted)]">Routes across both islands</div>
              </div>
            </div>
            <div>
              <Link href="/about" className="anz-btn anz-btn-ghost">
                About Kiwi Globe Tours →
              </Link>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {testimonials.length > 0 ? (
              <>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="eyebrow">Guest stories</span>
                    <h2 className="font-display text-2xl font-black text-[var(--fg)]">Verified traveller notes</h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {testimonials.slice(0, 2).map((item, idx) => (
                    <article
                      key={`${item.name}-${idx}`}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-sm"
                    >
                      <p className="text-sm leading-relaxed text-[var(--fg)]">&ldquo;{item.text}&rdquo;</p>
                      <div className="mt-4 border-t border-[var(--line)] pt-3 text-xs font-bold text-[var(--fg-muted)]">
                        {item.name}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="eyebrow">Field notes</span>
                    <h2 id="guides-heading" className="font-display text-2xl font-black text-[var(--fg)]">
                      Practical travel guides
                    </h2>
                  </div>
                  <Link
                    href="/travel-insights"
                    className="text-sm font-bold text-[var(--secondary)] hover:text-[var(--accent)]"
                  >
                    All guides →
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {posts.slice(0, 2).map((post) => (
                    <Link
                      key={post.slug}
                      href={`/travel-insights/${post.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--secondary)]/60 hover:shadow-md"
                    >
                      {post.coverImage && (
                        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-soft)]">
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-5">
                        <span className="font-mono text-xs text-[var(--secondary)]">Travel Guide</span>
                        <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[var(--fg)] group-hover:text-[var(--secondary)]">
                          {post.title}
                        </h3>
                        <span className="mt-auto pt-4 text-xs font-bold text-[var(--fg-muted)] group-hover:text-[var(--secondary)]">
                          Read guide →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
