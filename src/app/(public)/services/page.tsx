import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Ways to travel" };

export default function ServicesPage() {
  return <>
    <PageHero plain title="Ways to travel" />
    <div className="mx-auto max-w-6xl px-5 py-12">
      {[
        ["/tours", "Scheduled tours", "Compare half-day and full-day routes, prices and departure dates."],
        ["/private-tours", "Private trips", "Request a vehicle and guide for your group."],
        ["/cruise-excursions", "A day ashore", "Plan pickup and return around your ship’s port call."],
      ].map(([href, title, detail]) => (
        <Link key={href} href={href} className="grid items-center gap-3 border-b border-[var(--line)] py-8 sm:grid-cols-2">
          <h2 className="h-m">{title}</h2><p className="text-sm text-[var(--fg-muted)]">{detail}</p>
        </Link>
      ))}
    </div>
  </>;
}
