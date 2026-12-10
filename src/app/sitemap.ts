import type { MetadataRoute } from "next";
import { getTours, getDestinations, getPosts } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/tours",
    "/self-drive-tours",
    "/tours/multi-day-tours",
    "/regions",
    "/destinations",
    "/services",
    "/family-holidays",
    "/couples-holidays",
    "/luxury-group-holidays",
    "/solo-holidays",
    "/about",
    "/sustainability",
    "/contact",
    "/cruise-excursions",
    "/travel-insights",
    "/faq",
    "/private-tours",
    "/gift-vouchers",
  ];

  let tours: Awaited<ReturnType<typeof getTours>> = [];
  let destinations: Awaited<ReturnType<typeof getDestinations>> = [];
  let posts: Awaited<ReturnType<typeof getPosts>> = [];
  try {
    [tours, destinations, posts] = await Promise.all([getTours(), getDestinations(), getPosts()]);
  } catch {
    // DB unavailable — emit static paths only.
  }

  const priorities: Record<string, number> = {
    "": 1.0,
    "/tours": 0.9,
    "/self-drive-tours": 0.85,
    "/tours/multi-day-tours": 0.85,
    "/regions": 0.85,
    "/services": 0.8,
    "/destinations": 0.75,
    "/family-holidays": 0.8,
    "/couples-holidays": 0.8,
    "/luxury-group-holidays": 0.8,
    "/solo-holidays": 0.8,
    "/cruise-excursions": 0.75,
    "/private-tours": 0.75,
    "/gift-vouchers": 0.6,
    "/about": 0.6,
    "/contact": 0.6,
    "/travel-insights": 0.6,
    "/faq": 0.5,
    "/sustainability": 0.4,
  };
  const freq = (p: string) => (p === "" || p === "/tours" ? ("daily" as const) : ("weekly" as const));

  return [
    ...staticPaths.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: freq(p),
      priority: priorities[p] ?? 0.5,
    })),
    ...tours.map((t) => ({
      url: `${SITE_URL}/tours/${t.slug}`,
      changeFrequency: "weekly" as const,
      priority: t.featured ? 0.9 : 0.8,
    })),
    ...destinations.filter((d) => d.status === "active").map((d) => ({
      url: `${SITE_URL}/destinations/${d.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/travel-insights/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
