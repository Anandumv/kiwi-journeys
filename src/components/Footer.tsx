import Link from "next/link";
import { Logo } from "./Logo";

export function Footer({
  name,
  logoImage,
  tagline,
  phone,
  phoneHref,
  email,
  address,
}: {
  name: string;
  logoImage?: string | null;
  footerTagline?: string;
  tagline?: string;
  phone: string;
  phoneHref: string;
  email: string;
  address?: string;
  social?: Record<string, string>;
}) {
  return (
    <footer id="foot" className="relative z-[40] w-full bg-[#001F34] text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Logo name={name} logoImage={logoImage} light />
            <p className="max-w-sm text-sm leading-relaxed text-[#A5CAEE]">
              {tagline ||
                "Custom New Zealand travel packages and small-group day excursions across both islands — operated locally."}
            </p>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Explore</h2>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#A5CAEE]">
              <Link href="/tours" className="transition-colors hover:text-white">Day Tours</Link>
              <Link href="/self-drive-tours" className="transition-colors hover:text-white">Self-Drive</Link>
              <Link href="/tours/multi-day-tours" className="transition-colors hover:text-white">Multi-Day</Link>
              <Link href="/regions" className="transition-colors hover:text-white">Regions</Link>
              <Link href="/private-tours" className="transition-colors hover:text-white">Private Trips</Link>
              <Link href="/cruise-excursions" className="transition-colors hover:text-white">Cruise Shore</Link>
              <Link href="/travel-insights" className="transition-colors hover:text-white">Travel Guides</Link>
              <Link href="/about" className="transition-colors hover:text-white">About Us</Link>
              <Link href="/faq" className="transition-colors hover:text-white">FAQ</Link>
            </nav>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Speak with a specialist</h2>
            <div className="space-y-1.5 text-sm text-[#A5CAEE]">
              <div>
                <a href={phoneHref} className="font-mono transition-colors hover:text-white">
                  {phone}
                </a>
              </div>
              <div>
                <a href={`mailto:${email}`} className="transition-colors hover:text-white">
                  {email}
                </a>
              </div>
            </div>
            <Link
              href="/private-tours"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#001F34] transition-colors hover:bg-[#5ED7FF]"
            >
              Plan your trip
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#A5CAEE] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} {name}</span>
            {address && <span className="text-white/60">· {address}</span>}
          </div>
          <nav aria-label="Footer utilities" className="flex flex-wrap gap-x-5 gap-y-1.5">
            <Link href="/booking/lookup" className="hover:text-white">Manage Booking</Link>
            <Link href="/gift-vouchers" className="hover:text-white">Gift Vouchers</Link>
            <Link href="/sustainability" className="hover:text-white">Sustainability</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-use" className="hover:text-white">Terms & Cancellation</Link>
            <Link href="/visual-credit" className="hover:text-white">Credits</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
