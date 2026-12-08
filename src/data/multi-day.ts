export type MultiDayPackage = {
  slug: string;
  title: string;
  routeMeta: string;
  durationLabel: string;
  summary: string;
  priceLabel: string;
  priceFromCents: number;
  formatLabel: string;
  accomBadge: string;
  image: string;
  kind: "scheduled" | "custom";
};

export const multiDayPackages: MultiDayPackage[] = [
  {
    "slug": "bay-of-islands-paihia-2-day-tour-cruise-with-accommodation",
    "title": "Bay of Islands & Paihia 2 Day Tour & Cruise with accommodation",
    "routeMeta": "Departs Auckland · Bay of Islands",
    "durationLabel": "2 days / 36 hours",
    "summary": "Two-day Northland journey from Auckland with overnight accommodation included and a Bay of Islands cruise on this itinerary.",
    "priceLabel": "From NZD $949",
    "priceFromCents": 94900,
    "formatLabel": "Shared Small-Group",
    "accomBadge": "Accommodation included",
    "image": "/images/brand/Beach.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "bay-of-islands-paihia-2-day-tour-cruise-excluding-accommodation",
    "title": "Bay of Islands & Paihia 2 Day Tour & Cruise excluding accommodation",
    "routeMeta": "Departs Auckland · Bay of Islands",
    "durationLabel": "2 days / 36 hours",
    "summary": "The same two-day Auckland to Bay of Islands cruise itinerary, with overnight accommodation arranged separately.",
    "priceLabel": "From NZD $729",
    "priceFromCents": 72900,
    "formatLabel": "Shared Small-Group",
    "accomBadge": "Accommodation excluded",
    "image": "/images/brand/Hero-Ocean-Alps.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "hobbiton-waitomo-rotorua-taupo-hamilton-gardens-2-day-tour-including-accommodation",
    "title": "Hobbiton, Waitomo, Rotorua, Taupo & Hamilton Gardens 2-Day Tour - Including Accommodation",
    "routeMeta": "Departs Auckland · Hobbiton, Waitomo & Rotorua",
    "durationLabel": "2 days / 36 hours",
    "summary": "Two-day central North Island itinerary covering Hobbiton, Waitomo, Rotorua, Taupō and Hamilton Gardens, with overnight accommodation included.",
    "priceLabel": "From NZD $909",
    "priceFromCents": 90900,
    "formatLabel": "Shared Small-Group",
    "accomBadge": "Accommodation included",
    "image": "/images/brand/Glow-Worms.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "hobbiton-waitomo-rotorua-taupo-hamilton-gardens-2-day-tour-excluding-accommodation",
    "title": "Hobbiton, Waitomo, Rotorua, Taupo & Hamilton Gardens 2-Day Tour - Excluding Accommodation",
    "routeMeta": "Departs Auckland · Hobbiton, Waitomo & Rotorua",
    "durationLabel": "2 days / 36 hours",
    "summary": "The same two-day central North Island itinerary, with overnight accommodation arranged separately.",
    "priceLabel": "From NZD $749",
    "priceFromCents": 74900,
    "formatLabel": "Shared Small-Group",
    "accomBadge": "Accommodation excluded",
    "image": "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "southern-highlights-tour-3-days-2-nights",
    "title": "Southern Highlights Tour - 3 Days / 2 Nights",
    "routeMeta": "Departs Queenstown · Southern Highlights",
    "durationLabel": "3 days / 2 nights",
    "summary": "Three-day deep-south itinerary from Queenstown with accommodation included across two nights.",
    "priceLabel": "From NZD $1850",
    "priceFromCents": 185000,
    "formatLabel": "Shared Small-Group",
    "accomBadge": "Accommodation included",
    "image": "/images/brand/Queenstown-NZ.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "southern-highlights-tour-5-days-4-nights",
    "title": "Southern Highlights Tour – 5 Days / 4 Nights",
    "routeMeta": "Departs Queenstown · Southern Highlights",
    "durationLabel": "5 days / 4 nights",
    "summary": "Longer deep-south loop from Queenstown with accommodation included across four nights.",
    "priceLabel": "From NZD $3280",
    "priceFromCents": 328000,
    "formatLabel": "Shared Small-Group",
    "accomBadge": "Accommodation included",
    "image": "/images/brand/Queens.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "queenstown-to-christchurch-via-franz-josef-excluding-accommodation",
    "title": "Queenstown to Christchurch via Franz Josef - Excluding Accommodation",
    "routeMeta": "Queenstown to Christchurch · One way",
    "durationLabel": "2 days / 48 hours",
    "summary": "Two-day one-way West Coast route from Queenstown to Christchurch via Franz Josef. Overnight accommodation is arranged separately.",
    "priceLabel": "From NZD $580",
    "priceFromCents": 58000,
    "formatLabel": "Shared Small-Group · One Way",
    "accomBadge": "Accommodation excluded",
    "image": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "christchurch-to-queenstown-via-franz-josef-excluding-accommodation",
    "title": "Christchurch to Queenstown via Franz Josef - Excluding Accommodation",
    "routeMeta": "Christchurch to Queenstown · One way",
    "durationLabel": "2 days / 48 hours",
    "summary": "Two-day one-way West Coast route from Christchurch to Queenstown via Franz Josef. Overnight accommodation is arranged separately.",
    "priceLabel": "From NZD $580",
    "priceFromCents": 58000,
    "formatLabel": "Shared Small-Group · One Way",
    "accomBadge": "Accommodation excluded",
    "image": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "kind": "scheduled"
  },
  {
    "slug": "south-island-scenic-journey",
    "title": "South Island scenic journey",
    "routeMeta": "Package",
    "durationLabel": "South Island",
    "summary": "A flexible multi-day route linking Canterbury high country, Queenstown and Fiordland highlights — shaped with Kiwi Globe Tours around your dates.",
    "priceLabel": "Tailored quote",
    "priceFromCents": 0,
    "formatLabel": "Tailored Journey",
    "accomBadge": "",
    "image": "/images/brand/hero-aotearoa.jpg",
    "kind": "custom"
  },
  {
    "slug": "custom-north-island-journey",
    "title": "Custom North Island journey",
    "routeMeta": "Planning category",
    "durationLabel": "North Island",
    "summary": "Culture, geothermal landscapes, coastline and city gateways planned as a connected North Island itinerary.",
    "priceLabel": "Tailored quote",
    "priceFromCents": 0,
    "formatLabel": "Tailored Journey",
    "accomBadge": "",
    "image": "/images/brand/Viaduct.jpg",
    "kind": "custom"
  },
  {
    "slug": "custom-south-island-journey",
    "title": "Custom South Island journey",
    "routeMeta": "Planning category",
    "durationLabel": "South Island",
    "summary": "Alpine lakes, Mackenzie Country, Queenstown and Fiordland linked into a South Island route that suits your pace.",
    "priceLabel": "Tailored quote",
    "priceFromCents": 0,
    "formatLabel": "Tailored Journey",
    "accomBadge": "",
    "image": "/images/general/arthurs-pass-landscape.jpg",
    "kind": "custom"
  },
  {
    "slug": "combined-north-and-south-island-journey",
    "title": "Combined North and South Island journey",
    "routeMeta": "Planning category",
    "durationLabel": "Both islands",
    "summary": "North and South Island highlights in one continuous itinerary with transfers and stays coordinated by Kiwi Globe Tours.",
    "priceLabel": "Tailored quote",
    "priceFromCents": 0,
    "formatLabel": "Tailored Journey",
    "accomBadge": "",
    "image": "/images/brand/Railway3.jpg",
    "kind": "custom"
  },
  {
    "slug": "guided-private-journey",
    "title": "Guided / private journey",
    "routeMeta": "Planning category",
    "durationLabel": "Guided / private",
    "summary": "Private chauffeur-driven or driver-guide touring with pacing, stays and experiences shaped around your party.",
    "priceLabel": "Tailored quote",
    "priceFromCents": 0,
    "formatLabel": "Tailored Journey",
    "accomBadge": "",
    "image": "/images/tours/akaroa-day-tour/7395a4_1eeaa091aa3b4f77b03d91a41ae8743e-mv2_4.jpg",
    "kind": "custom"
  },
  {
    "slug": "self-drive-journey",
    "title": "Self-drive journey",
    "routeMeta": "Planning category",
    "durationLabel": "Self-drive",
    "summary": "Travel at your own pace with a tailored route, rental vehicle, accommodation and activities coordinated by Kiwi Globe Tours.",
    "priceLabel": "Tailored quote",
    "priceFromCents": 0,
    "formatLabel": "Tailored Journey",
    "accomBadge": "",
    "image": "/images/tours/waipara-wine-trail/7395a4_a8d0c4b3b31947f386f50368b5dfa7b5-mv2_1.jpg",
    "kind": "custom"
  }
];
