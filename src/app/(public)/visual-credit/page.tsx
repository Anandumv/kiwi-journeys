import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Visual Credit",
  description: "Photography and media credits for Kiwi Globe Tours across Aotearoa New Zealand.",
};

export default function VisualCreditPage() {
  return (
    <>
      <PageHero
        plain
        title="Visual Credit"
        subtitle="Photography & destination imagery across Kiwi Globe Tours."
      />
      <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <div className="space-y-4 leading-relaxed text-[var(--fg-muted)]">
          <p>
            Photography across this site features landscapes, routes, marine wildlife encounters, and regional experiences
            from across Aotearoa New Zealand — including Fiordland, Canterbury, Mackenzie Country, Queenstown, Waitomo, and
            Rotorua.
          </p>
          <p>
            All tour photography and editorial artwork remain the property of Kiwi Globe Tours and our regional operator
            partners. For licensing or media enquiries, please{" "}
            <Link href="/contact" className="font-semibold text-[var(--accent)] underline underline-offset-4">
              contact our team
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
