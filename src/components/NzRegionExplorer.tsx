"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MAP_SVG_INNER, MAP_SVG_VIEWBOX, NZ_REGIONS, type NZRegion } from "@/data/nz-regions";
import styles from "./AnzHome.module.css";

export function NzRegionExplorer({
  island: initialIsland = "all",
  initialRegionSlug,
}: {
  island?: "north" | "south" | "all";
  initialRegionSlug?: string;
}) {
  const [island, setIsland] = useState<"north" | "south" | "all">(initialIsland);

  const filteredRegions = useMemo(
    () => (island === "all" ? NZ_REGIONS : NZ_REGIONS.filter((r) => r.island === island)),
    [island],
  );

  const defaultRegion = useMemo(
    () =>
      filteredRegions.find((r) => r.slug === initialRegionSlug) ??
      filteredRegions[0],
    [filteredRegions, initialRegionSlug],
  );

  const [activeSlug, setActiveSlug] = useState(defaultRegion.slug);
  const activeRegion: NZRegion = useMemo(
    () => filteredRegions.find((r) => r.slug === activeSlug) ?? defaultRegion,
    [filteredRegions, activeSlug, defaultRegion],
  );

  const regionByMapId = useMemo(() => {
    const map: Record<string, NZRegion> = {};
    for (const r of filteredRegions) {
      const ids = r.mapRegions?.length ? r.mapRegions : [r.mapRegion];
      for (const id of ids) {
        if (id && !map[id]) map[id] = r;
      }
    }
    return map;
  }, [filteredRegions]);

  const interactiveSvg = useMemo(() => {
    const activeIds = new Set(activeRegion.mapRegions?.length ? activeRegion.mapRegions : [activeRegion.mapRegion]);
    return MAP_SVG_INNER.replace(/<path\s+([^>]*?)id="([^"]+)"([^>]*)>/g, (full, pre, id, post) => {
      const dest = regionByMapId[id];
      if (!dest) return full;
      const isAct = activeIds.has(id) ? " is-active" : "";
      const injected = `class="${id} region is-dest${isAct}" data-dest-slug="${dest.slug}" tabindex="0" role="button" aria-label="${dest.region}"`;
      const cleanedPre = pre.replace(/class="[^"]*"\s*/g, "");
      const cleanedPost = post.replace(/class="[^"]*"\s*/g, "");
      return `<path ${cleanedPre}id="${id}" ${injected}${cleanedPost}>`;
    });
  }, [activeRegion, regionByMapId]);

  function onMapClick(e: React.SyntheticEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement | null;
    const pathEl = target?.closest("path[data-dest-slug]") as SVGPathElement | null;
    if (pathEl?.dataset.destSlug) {
      setActiveSlug(pathEl.dataset.destSlug);
    }
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-12">
      <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[var(--line)] pb-5" role="group" aria-label="Filter by island">
        {([
          ["all", `All regions (${NZ_REGIONS.length})`],
          ["north", `North Island (${NZ_REGIONS.filter((r) => r.island === "north").length})`],
          ["south", `South Island (${NZ_REGIONS.filter((r) => r.island === "south").length})`],
        ] as const).map(([key, label]) => {
          const active = island === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setIsland(key);
                if (typeof window !== "undefined") {
                  const qs = key === "all" ? "" : `?island=${key}`;
                  window.history.replaceState(null, "", `/regions${qs}`);
                }
              }}
              className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-xs"
                  : "border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--fg-muted)] hover:border-[var(--secondary)] hover:text-[var(--fg)]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {filteredRegions.map((r) => (
          <button
            key={r.slug}
            type="button"
            onClick={() => setActiveSlug(r.slug)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              r.slug === activeRegion.slug
                ? "bg-[var(--secondary)] text-white shadow-xs"
                : "border border-[var(--line)] bg-[var(--bg-paper)] text-[var(--fg-muted)] hover:border-[var(--secondary)] hover:text-[var(--fg)]"
            }`}
          >
            {r.region}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-5 shadow-xs lg:sticky lg:top-24">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">Select a region on the map</p>
          <div
            className={`${styles.mapStage} mx-auto`}
            onClick={onMapClick}
            dangerouslySetInnerHTML={{
              __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MAP_SVG_VIEWBOX}" aria-label="Interactive New Zealand region map">${interactiveSvg}</svg>`,
            }}
          />
        </div>

        <div className="space-y-8 rounded-2xl border border-[var(--line)] bg-[var(--bg-paper)] p-6 shadow-sm sm:p-8">
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]">
            <Image
              src={activeRegion.image}
              alt={activeRegion.region}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--secondary)]">
              {activeRegion.no} · {activeRegion.parentRegion} · {activeRegion.island === "north" ? "North Island" : "South Island"}
            </p>
            <h2 className="h-l mt-1.5 text-[var(--fg)]">{activeRegion.region}</h2>
            <p className="mt-1 text-lg font-bold text-[var(--secondary)]">{activeRegion.title}</p>
            <p className="mt-3 text-base leading-relaxed text-[var(--fg-muted)]">{activeRegion.intro}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">Best Time to Visit</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{activeRegion.best}</p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">Getting There &amp; Pacing</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{activeRegion.getting}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/destinations/${activeRegion.slug}`} className="anz-btn anz-btn-solid">
                {activeRegion.region} Day Tours
              </Link>
              <Link href={`/private-tours?tour=${encodeURIComponent(activeRegion.region)}`} className="anz-btn anz-btn-ghost">
                Ask about a day trip
              </Link>
            </div>
          </div>

          {activeRegion.spots.length > 0 && (
            <div className="border-t border-[var(--line)] pt-6">
              <p className="eyebrow mb-4">Highlights in {activeRegion.region}</p>
              <ol className="grid gap-4 sm:grid-cols-2">
                {activeRegion.spots.map((spot, idx) => (
                  <li key={spot.name} className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]/70 p-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-[var(--secondary)]" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-base font-bold text-[var(--fg)]">{spot.name}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{spot.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
