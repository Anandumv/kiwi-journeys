import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/lib/content";

type View = { image: string; label: string; href: string };

export function CinematicHero({
  settings,
  destinations,
}: {
  settings: SiteSettings;
  destinations: string[];
  views?: View[];
}) {
  const heroImage = settings.heroImage || "/images/brand/Hero-Ocean-Alps.jpg";
  const headline = settings.tagline || "New Zealand Travel Packages & Day Tours";
  const subhead =
    settings.description ||
    "Small-group day excursions and tailored private journeys across the North and South Islands.";

  return (
    <div id="hero" className="relative bg-[var(--bg)]">
      {/* Full-bleed Panorama Hero */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#001F34] text-white lg:min-h-[600px]">
        <Image
          src={heroImage}
          alt={headline}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#001F34]/85 via-[#001F34]/55 to-[#001F34]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-16 pb-24 lg:px-10 lg:py-24 lg:pb-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#D9AA64]" aria-hidden="true" />
            Aotearoa New Zealand
          </span>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            {headline}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8F1F5] sm:text-lg">
            {subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/tours"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#001F34] shadow-md transition hover:bg-[#5ED7FF]"
            >
              Explore Day Tours
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/private-tours"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Plan a private trip
            </Link>
          </div>
        </div>
      </section>

      {/* Overlapping Floating Quick-Finder Bar */}
      <div className="relative z-20 mx-auto -mt-10 max-w-[1280px] px-6 lg:px-10">
        <form
          action="/tours"
          method="get"
          className="grid grid-cols-1 gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-4 shadow-lg md:grid-cols-12 md:items-end md:p-5"
        >
          <div className="md:col-span-5">
            <label
              htmlFor="hero-destination"
              className="block text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]"
            >
              Destination
            </label>
            <select
              id="hero-destination"
              name="destination"
              defaultValue=""
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-base font-medium text-[var(--fg)] focus:border-[var(--secondary)] focus:outline-none sm:text-sm"
            >
              <option value="">All New Zealand regions</option>
              {destinations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="hero-search"
              className="block text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]"
            >
              Keyword or highlight
            </label>
            <input
              id="hero-search"
              name="q"
              type="text"
              placeholder="Milford Sound, Hobbiton, Aoraki…"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-base text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--secondary)] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="md:col-span-3">
            <button type="submit" className="anz-btn anz-btn-solid min-h-11 w-full">
              Find tours
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
