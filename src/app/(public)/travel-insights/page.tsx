import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getPosts } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "New Zealand Travel Guides & Insights",
  description:
    "Practical New Zealand travel guides — self-drive pacing, Milford Sound two-day planning, Cook Strait ferry tips, seasonal advice and Middle-earth routes.",
  alternates: { canonical: `${SITE_URL}/travel-insights` },
};

export default async function BlogIndex() {
  const posts = await getPosts();
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/travel-insights`,
    url: `${SITE_URL}/travel-insights`,
    name: "New Zealand Travel Guides & Insights",
    description: "Practical New Zealand travel guides and planning advice from Kiwi Globe Tours.",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogLd) }} />
      <PageHero
        plain
        eyebrow="Field Notes"
        title="New Zealand travel guides"
        subtitle="Local walks, driving times, scenic stops, and practical advice for planning your journey."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16" aria-label="Articles">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Link
              key={p.slug}
              href={`/travel-insights/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--secondary)]/60 hover:shadow-md"
            >
              {p.coverImage && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-soft)]">
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--secondary)]">
                  <span>{String(i + 1).padStart(2, "0")} · Guide</span>
                  <time dateTime={new Date(p.date).toISOString()} className="text-[var(--fg-muted)]">
                    {new Date(p.date).toLocaleDateString("en-NZ", { day: "numeric", month: "short", year: "numeric" })}
                  </time>
                </div>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--secondary)]">
                  {p.title}
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">{p.excerpt}</p>
                <span className="mt-4 pt-2 text-xs font-bold text-[var(--secondary)]">
                  Read guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
