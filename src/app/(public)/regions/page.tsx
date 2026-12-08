import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { NzRegionExplorer } from "@/components/NzRegionExplorer";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const metadata: Metadata = {
  title: "All New Zealand Regions — Interactive Map",
  description:
    "Explore 15 regions across both islands of New Zealand — Queenstown, Milford Sound, Canterbury, West Coast, Marlborough, Tasman, Auckland, Northland, Rotorua and Wellington.",
  alternates: { canonical: `${SITE_URL}/regions` },
};

export default async function RegionsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; island?: string }>;
}) {
  const { region, island: rawIsland } = await searchParams;
  const island = rawIsland === "north" || rawIsland === "south" ? rawIsland : "all";
  return (
    <>
      <PageHero
        plain
        title="New Zealand by region"
        subtitle="Pick a region on the map for local highlights, seasonal timing and matching day tours."
      />

      <NzRegionExplorer island={island} initialRegionSlug={region} />
    </>
  );
}
