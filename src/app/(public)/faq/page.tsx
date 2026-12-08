import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { faqCategories } from "@/data/faq";
import { PageHero } from "@/components/PageHero";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about booking Kiwi Globe Tours day tours — cancellations, what to bring, group bookings, accessibility and more.",
  alternates: { canonical: `${SITE_URL}/faq` },
};

export default function FaqPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqLd) }}
      />
      <PageHero
        plain
        eyebrow="Help Centre"
        title="Frequently asked questions"
        subtitle="Clear answers about pickup windows, luggage, payments, and changing your plans."
      />
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-10 sm:py-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:px-10">
        <nav aria-label="FAQ topics" className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-5 lg:sticky lg:top-28 lg:h-fit">
          <p className="eyebrow">Topics</p>
          <ol className="mt-3 divide-y divide-[var(--line)]">
            {faqCategories.map((cat, i) => (
              <li key={cat.title}>
                <a href={`#faq-${i + 1}`} className="flex gap-3 py-3 text-sm font-bold text-[var(--fg-muted)] transition-colors hover:text-[var(--secondary)]">
                  <span className="font-mono text-xs tabular-nums text-[var(--secondary)]">{String(i + 1).padStart(2, "0")}</span>
                  <span>{cat.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
          <div className="space-y-12">
            {faqCategories.map((cat, i) => (
              <section key={cat.title} id={`faq-${i + 1}`} className="scroll-mt-28">
                <h2 className="h-m mb-4 text-[var(--fg)]">
                  {cat.title}
                </h2>
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] px-5 py-4 shadow-xs"
                    >
                      <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-6 text-base font-bold text-[var(--fg)] marker:hidden [&::-webkit-details-marker]:hidden">
                        <span>{item.q}</span>
                        <span className="shrink-0 text-[var(--secondary)] transition-transform duration-200 group-open:rotate-180">
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            <path
                              d="M5 7.5L10 12.5L15 7.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </summary>
                      <p className="mt-3 border-t border-[var(--line)] pt-3 text-sm leading-relaxed text-[var(--fg-muted)]">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6 sm:p-8">
            <h2 className="h-m text-[var(--fg)]">Still have questions?</h2>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Our New Zealand operations team typically responds within one business day.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="anz-btn anz-btn-solid">
                Contact us
              </Link>
              <Link href="/private-tours" className="anz-btn anz-btn-ghost">
                Enquire about a private tour
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
