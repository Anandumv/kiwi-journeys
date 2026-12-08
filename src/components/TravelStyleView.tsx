import Link from "next/link";
import { PageHero } from "./PageHero";
import { TourCard } from "./TourCard";
import { getTours } from "@/lib/content";

type Guide = { title: string; subtitle: string; image: string; caption: string; note: string; pattern: string };

export async function TravelStyleView({ data }: { data: Guide }) {
  const match = new RegExp(data.pattern, "i");
  const tours = (await getTours()).filter(t => match.test(t.slug)).slice(0, 3);
  return <>
    <PageHero plain title={data.title} subtitle={data.subtitle} />
    <section className="mx-auto max-w-[1320px] px-5 py-14">
      <h2 className="h-m">Before you book</h2>
      <p className="my-4 max-w-xl text-[var(--fg-muted)]">{data.note}</p>
      <Link href="/private-tours" className="text-sm font-medium text-[var(--accent)] underline underline-offset-4">
        Ask about a private trip
      </Link>
      {tours.length > 0 && <>
        <h2 className="h-m mt-14 mb-6">Routes to consider</h2>
        <div className="grid gap-8 md:grid-cols-3">{tours.map(t => <TourCard key={t.slug} tour={t} />)}</div>
      </>}
      <Link className="anz-btn anz-btn-solid mt-8" href="/tours">All day tours</Link>
    </section>
  </>;
}
