// ─────────────────────────────────────────────────────────────────────────────
// TOUR CONTENT — adapted from ANZ Travel Services catalog for Kiwi Globe Tours.
// Prices are in NZD cents (integer). 0 = Price on request (tailored quote).
// ─────────────────────────────────────────────────────────────────────────────

export type PriceOption = {
  key: string;
  label: string;
  priceCents: number;
  seatsPerUnit: number;
  note?: string;
};

export type Tour = {
  slug: string;
  code: string;
  title: string;
  destination: string;
  category: "iconic-day-trips" | "wildlife" | "adventure" | "wine-food";
  durationLabel: string;
  durationMins: number;
  ageRange: string;
  startEnd: string;
  pickup: string;
  summary: string;
  priceFromCents: number;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  itinerary: string[];
  included: string[];
  optionalUpgrades?: string[];
  importantInfo?: string[];
  priceOptions: PriceOption[];
  departureTimes: string[];
  departureWeekdays: number[];
  capacityPerDeparture: number;
  closedMonths?: number[];
  featured?: boolean;
};

export const tours: Tour[] = [
  {
    "slug": "northland",
    "code": "KGT01",
    "title": "Northland",
    "destination": "Northland",
    "category": "iconic-day-trips",
    "durationLabel": "Full day",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "Far-north coastlines, lookouts and cultural landmarks reached on a long return day from Auckland.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/Beach.jpg",
    "gallery": [
      "/images/brand/Beach.jpg",
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-day-tour/7395a4_c62be8d813304068aa408445435a71f2-mv2_4.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided full day journey featuring Northland",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Northland.",
      "Far-north coastlines, lookouts and cultural landmarks reached on a long return day from Auckland.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "waitomo-glowworm-caves",
    "code": "KGT02",
    "title": "Waitomo Glowworm Caves",
    "destination": "Waitomo",
    "category": "wildlife",
    "durationLabel": "Full day",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "Glowworm caves arranged from Auckland as a tailored return day, or within selected scheduled combination tours.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/Glow-Worms.jpg",
    "gallery": [
      "/images/brand/Glow-Worms.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided full day journey featuring Waitomo",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Waitomo.",
      "Glowworm caves arranged from Auckland as a tailored return day, or within selected scheduled combination tours.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "taupo",
    "code": "KGT03",
    "title": "Taupō",
    "destination": "Taupō",
    "category": "iconic-day-trips",
    "durationLabel": "Full day",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "Lake Taupō shores and Huka Falls viewpoints on a day tour planned from Auckland. Optional activities can be discussed when you enquire.",
    "priceFromCents": 0,
    "heroImage": "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
    "gallery": [
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided full day journey featuring Taupō",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Taupō.",
      "Lake Taupō shores and Huka Falls viewpoints on a day tour planned from Auckland. Optional activities can be discussed when you enquire.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "lake-tekapo",
    "code": "KGT04",
    "title": "Lake Tekapo",
    "destination": "Lake Tekapo",
    "category": "iconic-day-trips",
    "durationLabel": "Full day",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Christchurch",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "A dedicated return Lake Tekapo day from Christchurch, shaped around lake shores, church viewpoints and high-country light.",
    "priceFromCents": 29900,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided full day journey featuring Lake Tekapo",
      "Comfortable small-group transport departing Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Lake Tekapo.",
      "A dedicated return Lake Tekapo day from Christchurch, shaped around lake shores, church viewpoints and high-country light.",
      "Return to Christchurch at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": true
  },
  {
    "slug": "christchurch-to-queenstown-via-lake-tekapo",
    "code": "KGT05",
    "title": "Christchurch to Queenstown via Lake Tekapo",
    "destination": "Queenstown",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Queenstown",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "One-way shared sightseeing transfer from Christchurch to Queenstown with Mackenzie Country lake and alpine stops.",
    "priceFromCents": 39900,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Christchurch to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Queenstown.",
      "One-way shared sightseeing transfer from Christchurch to Queenstown with Mackenzie Country lake and alpine stops.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 39900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 27900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "doubtful-sound",
    "code": "KGT06",
    "title": "Doubtful Sound",
    "destination": "Doubtful Sound",
    "category": "iconic-day-trips",
    "durationLabel": "Full day",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A quieter Fiordland day with lake and sound segments arranged through Kiwi Globe Tours from Queenstown.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/hero-aotearoa.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided full day journey featuring Doubtful Sound",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Doubtful Sound.",
      "A quieter Fiordland day with lake and sound segments arranged through Kiwi Globe Tours from Queenstown.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "glenorchy-and-paradise",
    "code": "KGT07",
    "title": "Glenorchy and Paradise",
    "destination": "Glenorchy & Paradise",
    "category": "iconic-day-trips",
    "durationLabel": "Half / Full Day",
    "durationMins": 480,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "Lake Wakatipu headwaters, Glenorchy township and Paradise valley scenery close to Queenstown.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/brand/Queenstown-NZ.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided half / full day journey featuring Glenorchy & Paradise",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Glenorchy & Paradise.",
      "Lake Wakatipu headwaters, Glenorchy township and Paradise valley scenery close to Queenstown.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "wanaka",
    "code": "KGT08",
    "title": "Wānaka",
    "destination": "Wānaka",
    "category": "iconic-day-trips",
    "durationLabel": "Full day",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "Lake Wānaka town, lookouts and optional scenic experiences on a full-day return sightseeing journey from Queenstown.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/Queenstown-NZ.jpg",
    "gallery": [
      "/images/brand/Queenstown-NZ.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided full day journey featuring Wānaka",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Wānaka.",
      "Lake Wānaka town, lookouts and optional scenic experiences on a full-day return sightseeing journey from Queenstown.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "arrowtown",
    "code": "KGT09",
    "title": "Arrowtown",
    "destination": "Arrowtown",
    "category": "iconic-day-trips",
    "durationLabel": "Half Day",
    "durationMins": 240,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "Historic Arrowtown streets and nearby valley scenery as a flexible Queenstown-side day.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/brand/Queenstown-NZ.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided half day journey featuring Arrowtown",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Arrowtown.",
      "Historic Arrowtown streets and nearby valley scenery as a flexible Queenstown-side day.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-highlights",
    "code": "KGT10",
    "title": "Queenstown Highlights",
    "destination": "Local Highlights",
    "category": "iconic-day-trips",
    "durationLabel": "Flexible day",
    "durationMins": 480,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A flexible local day covering lake views, lookouts and Queenstown stops chosen with your Kiwi Globe Tours guide.",
    "priceFromCents": 0,
    "heroImage": "/images/brand/Queenstown-NZ.jpg",
    "gallery": [
      "/images/brand/Queenstown-NZ.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided flexible day journey featuring Local Highlights",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Local Highlights.",
      "A flexible local day covering lake views, lookouts and Queenstown stops chosen with your Kiwi Globe Tours guide.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "enquiry",
        "label": "Tailored quote",
        "priceCents": 0,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "auckland-city-highlights",
    "code": "KGT11",
    "title": "Auckland City Highlights",
    "destination": "City Highlights",
    "category": "iconic-day-trips",
    "durationLabel": "4 hours",
    "durationMins": 240,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A four-hour circuit of Auckland’s harbour city, parks and lookouts — a compact introduction before a longer North Island day.",
    "priceFromCents": 9900,
    "heroImage": "/images/brand/Viaduct.jpg",
    "gallery": [
      "/images/brand/Viaduct.jpg",
      "/images/brand/Auckland-City.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Beach.jpg"
    ],
    "highlights": [
      "Guided 4 hours journey featuring City Highlights",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward City Highlights.",
      "A four-hour circuit of Auckland’s harbour city, parks and lookouts — a compact introduction before a longer North Island day.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 9900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 6900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": true
  },
  {
    "slug": "auckland-s-wild-west-coast-black-sand-beaches",
    "code": "KGT12",
    "title": "Auckland's Wild West Coast & Black Sand Beaches",
    "destination": "West Coast",
    "category": "iconic-day-trips",
    "durationLabel": "7 hours",
    "durationMins": 420,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "West-coast beaches and clifftop lookouts on a seven-hour return day from Auckland, including the region’s dark volcanic sand.",
    "priceFromCents": 17500,
    "heroImage": "/images/brand/Hero-Ocean-Alps.jpg",
    "gallery": [
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/brand/Beach.jpg",
      "/images/brand/Viaduct.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg"
    ],
    "highlights": [
      "Guided 7 hours journey featuring West Coast",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward West Coast.",
      "West-coast beaches and clifftop lookouts on a seven-hour return day from Auckland, including the region’s dark volcanic sand.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 17500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 12200,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "cathedral-cove-coromandel-coastal-adventure-tour-with-lunch",
    "code": "KGT13",
    "title": "Cathedral Cove & Coromandel Coastal Adventure Tour with Lunch",
    "destination": "Cathedral Cove & Coromandel",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour return day from Auckland to the Coromandel coast, including Cathedral Cove and lunch on this itinerary.",
    "priceFromCents": 25900,
    "heroImage": "/images/brand/Beach.jpg",
    "gallery": [
      "/images/brand/Beach.jpg",
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Cathedral Cove & Coromandel",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Cathedral Cove & Coromandel.",
      "A twelve-hour return day from Auckland to the Coromandel coast, including Cathedral Cove and lunch on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 25900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 18100,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "cathedral-cove-hot-water-beach-coromandel-peninsula-with-lunch",
    "code": "KGT14",
    "title": "Cathedral Cove, Hot Water Beach & Coromandel Peninsula with Lunch",
    "destination": "Cathedral Cove & Hot Water Beach",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Coromandel return day from Auckland that pairs Cathedral Cove with Hot Water Beach, with lunch included.",
    "priceFromCents": 25900,
    "heroImage": "/images/brand/Hero-Ocean-Alps.jpg",
    "gallery": [
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/brand/Beach.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Cathedral Cove & Hot Water Beach",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Cathedral Cove & Hot Water Beach.",
      "A twelve-hour Coromandel return day from Auckland that pairs Cathedral Cove with Hot Water Beach, with lunch included.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 25900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 18100,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "epic-snow-day-tour",
    "code": "KGT15",
    "title": "Epic Snow Day Tour",
    "destination": "Snow Day",
    "category": "adventure",
    "durationLabel": "8 hours",
    "durationMins": 480,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "An eight-hour alpine snow day from Queenstown for play and mountain views — skiing is not required on this itinerary.",
    "priceFromCents": 22500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/jet-boating-waimakariri/7395a4_0b83041e18ff404da8fef6463d9d2e0e-mv2_2.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 8 hours journey featuring Snow Day",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Snow Day.",
      "An eight-hour alpine snow day from Queenstown for play and mountain views — skiing is not required on this itinerary.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 22500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 15700,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "hobbiton-rotorua-including-te-puia",
    "code": "KGT16",
    "title": "Hobbiton & Rotorua including Te Puia",
    "destination": "Hobbiton & Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A thirteen-hour return combination from Auckland covering Hobbiton and Rotorua, with Te Puia included on this itinerary.",
    "priceFromCents": 42900,
    "heroImage": "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
    "gallery": [
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Hobbiton & Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Hobbiton & Rotorua.",
      "A thirteen-hour return combination from Auckland covering Hobbiton and Rotorua, with Te Puia included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 42900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 30000,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": true
  },
  {
    "slug": "hobbiton-rotorua-including-wai-o-tapu",
    "code": "KGT17",
    "title": "Hobbiton & Rotorua including Wai-O-Tapu",
    "destination": "Hobbiton & Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A thirteen-hour return combination from Auckland covering Hobbiton and Rotorua, with Wai-O-Tapu included on this itinerary.",
    "priceFromCents": 42900,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Hobbiton & Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Hobbiton & Rotorua.",
      "A thirteen-hour return combination from Auckland covering Hobbiton and Rotorua, with Wai-O-Tapu included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 42900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 30000,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "hobbiton-waitomo-caves-including-lunch",
    "code": "KGT18",
    "title": "Hobbiton & Waitomo Caves including Lunch",
    "destination": "Hobbiton & Waitomo",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour return day from Auckland pairing Hobbiton with Waitomo’s glowworm caves, with lunch included.",
    "priceFromCents": 37900,
    "heroImage": "/images/brand/Glow-Worms.jpg",
    "gallery": [
      "/images/brand/Glow-Worms.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Hobbiton & Waitomo",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Hobbiton & Waitomo.",
      "A twelve-hour return day from Auckland pairing Hobbiton with Waitomo’s glowworm caves, with lunch included.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 37900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 26500,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "hobbiton-movie-set-tour-from-auckland",
    "code": "KGT19",
    "title": "Hobbiton Movie Set Tour from Auckland",
    "destination": "Hobbiton",
    "category": "iconic-day-trips",
    "durationLabel": "9 hours",
    "durationMins": 540,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "Return Hobbiton Movie Set tour from Auckland, approximately nine hours, with Hobbiton admission included.",
    "priceFromCents": 31500,
    "heroImage": "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
    "gallery": [
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 9 hours journey featuring Hobbiton",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Hobbiton.",
      "Return Hobbiton Movie Set tour from Auckland, approximately nine hours, with Hobbiton admission included.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 31500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 22000,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "milford-sound-tour-from-queenstown-with-cruise-picnic-lunch",
    "code": "KGT20",
    "title": "Milford Sound Tour from Queenstown with Cruise & Picnic Lunch",
    "destination": "Milford Sound",
    "category": "wine-food",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A thirteen-hour Queenstown return into Fiordland with a Milford Sound cruise and picnic lunch on the coach itinerary.",
    "priceFromCents": 36900,
    "heroImage": "/images/brand/hero-aotearoa.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Milford Sound",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Milford Sound.",
      "A thirteen-hour Queenstown return into Fiordland with a Milford Sound cruise and picnic lunch on the coach itinerary.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary",
      "Scenic cruise ticket"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 36900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 25800,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": true
  },
  {
    "slug": "milford-sound-tour-from-te-anau-with-cruise-picnic-lunch",
    "code": "KGT21",
    "title": "Milford Sound Tour from Te Anau with Cruise & Picnic Lunch",
    "destination": "Milford Sound",
    "category": "wine-food",
    "durationLabel": "7 hours",
    "durationMins": 420,
    "ageRange": "All Ages",
    "startEnd": "Te Anau to Te Anau",
    "pickup": "Pickup from central Te Anau accommodation or nominated meeting point",
    "summary": "A seven-hour Milford Sound day starting in Te Anau, with a cruise and picnic lunch included on this itinerary.",
    "priceFromCents": 29900,
    "heroImage": "/images/brand/hero-aotearoa.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 7 hours journey featuring Milford Sound",
      "Comfortable small-group transport departing Te Anau",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Te Anau with your local driver-guide and head toward Milford Sound.",
      "A seven-hour Milford Sound day starting in Te Anau, with a cruise and picnic lunch included on this itinerary.",
      "Return to Te Anau at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary",
      "Scenic cruise ticket"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "mt-cook-heli-hike-small-group-tour",
    "code": "KGT22",
    "title": "Mt Cook & Heli Hike Small Group Tour",
    "destination": "Mount Cook & Heli Hike",
    "category": "adventure",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A thirteen-hour Mount Cook day from Queenstown with a Tasman Glacier heli-hike included on this itinerary.",
    "priceFromCents": 122000,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Mount Cook & Heli Hike",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Mount Cook & Heli Hike.",
      "A thirteen-hour Mount Cook day from Queenstown with a Tasman Glacier heli-hike included on this itinerary.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 122000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 85400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "mt-cook-hooker-valley-track",
    "code": "KGT23",
    "title": "Mt Cook & Hooker Valley Track",
    "destination": "Mount Cook & Hooker Valley",
    "category": "iconic-day-trips",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A twelve-hour return day from Queenstown to Aoraki / Mount Cook, including time on the Hooker Valley Track.",
    "priceFromCents": 27500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Mount Cook & Hooker Valley",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Mount Cook & Hooker Valley.",
      "A twelve-hour return day from Queenstown to Aoraki / Mount Cook, including time on the Hooker Valley Track.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 27500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 19200,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "mt-cook-lake-tekapo-tour-from-christchurch",
    "code": "KGT24",
    "title": "Mt Cook & Lake Tekapo Tour from Christchurch",
    "destination": "Mount Cook & Tekapo",
    "category": "adventure",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Christchurch",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "Scheduled Mount Cook and Lake Tekapo day from Christchurch, covering both alpine destinations in one thirteen-hour itinerary.",
    "priceFromCents": 29900,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Mount Cook & Tekapo",
      "Comfortable small-group transport departing Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Mount Cook & Tekapo.",
      "Scheduled Mount Cook and Lake Tekapo day from Christchurch, covering both alpine destinations in one thirteen-hour itinerary.",
      "Return to Christchurch at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": true
  },
  {
    "slug": "mt-cook-ultimate-alpine-experience",
    "code": "KGT25",
    "title": "Mt Cook & Ultimate Alpine Experience",
    "destination": "Mount Cook",
    "category": "adventure",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A twelve-hour Mount Cook day from Queenstown combining scenic flight time, including glacier landing, on this itinerary.",
    "priceFromCents": 82400,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Mount Cook",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Mount Cook.",
      "A twelve-hour Mount Cook day from Queenstown combining scenic flight time, including glacier landing, on this itinerary.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 82400,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 57700,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "mt-cook-small-group-tour",
    "code": "KGT26",
    "title": "Mt Cook Small Group Tour",
    "destination": "Mount Cook",
    "category": "adventure",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A twelve-hour return day from Queenstown to Aoraki / Mount Cook village and viewpoints, without the heli-hike add-on.",
    "priceFromCents": 27500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Mount Cook",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Mount Cook.",
      "A twelve-hour return day from Queenstown to Aoraki / Mount Cook village and viewpoints, without the heli-hike add-on.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 27500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 19200,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "premium-milford-sound-fly-back-experience",
    "code": "KGT27",
    "title": "Premium Milford Sound Fly-Back Experience",
    "destination": "Milford Sound Fly-Back",
    "category": "adventure",
    "durationLabel": "10 hours",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Queenstown",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A ten-hour Milford Sound day from Queenstown with cruise time and a scenic flight return instead of the coach road back.",
    "priceFromCents": 89800,
    "heroImage": "/images/brand/hero-aotearoa.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 10 hours journey featuring Milford Sound Fly-Back",
      "Comfortable small-group transport departing Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Milford Sound Fly-Back.",
      "A ten-hour Milford Sound day from Queenstown with cruise time and a scenic flight return instead of the coach road back.",
      "Return to Queenstown at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 89800,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 62900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "premium-milford-sound-and-helicopter-tour",
    "code": "KGT28",
    "title": "Premium Milford Sound and Helicopter Tour",
    "destination": "Milford Sound",
    "category": "adventure",
    "durationLabel": "9 hours",
    "durationMins": 540,
    "ageRange": "All Ages",
    "startEnd": "Te Anau to Te Anau",
    "pickup": "Pickup from central Te Anau accommodation or nominated meeting point",
    "summary": "A nine-hour Te Anau departure combining a Milford Sound cruise with helicopter time over Fiordland.",
    "priceFromCents": 121000,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 9 hours journey featuring Milford Sound",
      "Comfortable small-group transport departing Te Anau",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Te Anau with your local driver-guide and head toward Milford Sound.",
      "A nine-hour Te Anau departure combining a Milford Sound cruise with helicopter time over Fiordland.",
      "Return to Te Anau at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 121000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 84700,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-highlights-tour-including-te-puia-tour-cultural-show-buffet-lunch",
    "code": "KGT29",
    "title": "Rotorua Highlights Tour including Te Puia Tour, Cultural Show & Buffet Lunch",
    "destination": "Rotorua",
    "category": "wine-food",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A thirteen-hour return day from Auckland centred on Te Puia, including the cultural show and buffet lunch on this itinerary.",
    "priceFromCents": 44200,
    "heroImage": "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
    "gallery": [
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A thirteen-hour return day from Auckland centred on Te Puia, including the cultural show and buffet lunch on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 44200,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 30900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-highlights-including-wai-o-tapu-polynesian-spa-lunch",
    "code": "KGT30",
    "title": "Rotorua Highlights including Wai-O-Tapu, Polynesian Spa & Lunch",
    "destination": "Rotorua",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Auckland return covering Wai-O-Tapu and Polynesian Spa, with lunch included on this itinerary.",
    "priceFromCents": 42400,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A twelve-hour Auckland return covering Wai-O-Tapu and Polynesian Spa, with lunch included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 42400,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 29700,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-highlights-including-wai-o-tapu-redwoods-treewalk-lunch",
    "code": "KGT31",
    "title": "Rotorua Highlights including Wai-O-Tapu, Redwoods Treewalk & Lunch",
    "destination": "Rotorua",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Auckland return covering Wai-O-Tapu and the Redwoods Treewalk, with lunch included on this itinerary.",
    "priceFromCents": 38400,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A twelve-hour Auckland return covering Wai-O-Tapu and the Redwoods Treewalk, with lunch included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 38400,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 26900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-highlights-including-wai-o-tapu-rotorua-canopy-ziplining-lunch",
    "code": "KGT32",
    "title": "Rotorua Highlights including Wai-O-Tapu, Rotorua Canopy Ziplining & Lunch",
    "destination": "Rotorua",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Auckland return covering Wai-O-Tapu and canopy ziplining, with lunch included on this itinerary.",
    "priceFromCents": 53800,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A twelve-hour Auckland return covering Wai-O-Tapu and canopy ziplining, with lunch included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 53800,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 37700,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-highlights-including-wai-o-tapu-secret-spot-hot-tubs-lunch",
    "code": "KGT33",
    "title": "Rotorua Highlights including Wai-O-Tapu, Secret Spot Hot Tubs & Lunch",
    "destination": "Rotorua",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Auckland return covering Wai-O-Tapu and Secret Spot hot tubs, with lunch included on this itinerary.",
    "priceFromCents": 38400,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A twelve-hour Auckland return covering Wai-O-Tapu and Secret Spot hot tubs, with lunch included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 38400,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 26900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-highlights-including-wai-o-tapu-te-puia-lunch",
    "code": "KGT34",
    "title": "Rotorua Highlights including Wai-O-Tapu, Te Puia & Lunch",
    "destination": "Rotorua",
    "category": "wine-food",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Auckland return covering Wai-O-Tapu and Te Puia, with lunch included on this itinerary.",
    "priceFromCents": 43400,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A twelve-hour Auckland return covering Wai-O-Tapu and Te Puia, with lunch included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 43400,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 30400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "tranzalpine-train-arthur-s-pass-day-tour-from-christchurch-with-lunch",
    "code": "KGT35",
    "title": "TranzAlpine Train & Arthur's Pass Day Tour from Christchurch with Lunch",
    "destination": "Arthur's Pass",
    "category": "wine-food",
    "durationLabel": "10 hours",
    "durationMins": 600,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Christchurch",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "TranzAlpine rail and road journey to Arthur’s Pass with included lunch, alpine villages and Southern Alps viewpoints.",
    "priceFromCents": 44900,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided 10 hours journey featuring Arthur's Pass",
      "Comfortable small-group transport departing Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Arthur's Pass.",
      "TranzAlpine rail and road journey to Arthur’s Pass with included lunch, alpine villages and Southern Alps viewpoints.",
      "Return to Christchurch at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 44900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 31400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": true
  },
  {
    "slug": "ultimate-auckland-experience-tour",
    "code": "KGT36",
    "title": "Ultimate Auckland Experience Tour",
    "destination": "City & Coast",
    "category": "iconic-day-trips",
    "durationLabel": "12 hours",
    "durationMins": 720,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour Auckland day linking city highlights with wider regional lookouts — distinct from the four-hour city circuit.",
    "priceFromCents": 25000,
    "heroImage": "/images/brand/Auckland-City.jpg",
    "gallery": [
      "/images/brand/Auckland-City.jpg",
      "/images/brand/Viaduct.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Beach.jpg"
    ],
    "highlights": [
      "Guided 12 hours journey featuring City & Coast",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward City & Coast.",
      "A twelve-hour Auckland day linking city highlights with wider regional lookouts — distinct from the four-hour city circuit.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 25000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 17500,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "waitomo-caves-rotorua-including-te-puia",
    "code": "KGT37",
    "title": "Waitomo Caves & Rotorua including Te Puia",
    "destination": "Waitomo & Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "13 hours",
    "durationMins": 780,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Auckland",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A thirteen-hour return combination from Auckland covering Waitomo caves and Rotorua, with Te Puia included on this itinerary.",
    "priceFromCents": 40900,
    "heroImage": "/images/brand/Glow-Worms.jpg",
    "gallery": [
      "/images/brand/Glow-Worms.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided 13 hours journey featuring Waitomo & Rotorua",
      "Comfortable small-group transport departing Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Waitomo & Rotorua.",
      "A thirteen-hour return combination from Auckland covering Waitomo caves and Rotorua, with Te Puia included on this itinerary.",
      "Return to Auckland at the end of the tour."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 40900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 28600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "08:00"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "auckland-to-paihia-via-west-coast",
    "code": "KGT38",
    "title": "Auckland to Paihia via West Coast",
    "destination": "Paihia",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Paihia",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A twelve-hour one-way journey from Auckland to Paihia via the west coast, finishing in the Bay of Islands rather than returning south.",
    "priceFromCents": 34900,
    "heroImage": "/images/tours/akaroa-day-tour/7395a4_1eeaa091aa3b4f77b03d91a41ae8743e-mv2_4.jpg",
    "gallery": [
      "/images/tours/akaroa-day-tour/7395a4_1eeaa091aa3b4f77b03d91a41ae8743e-mv2_4.jpg",
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-day-tour/7395a4_c62be8d813304068aa408445435a71f2-mv2_4.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Paihia",
      "Route: Auckland to Paihia",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Paihia.",
      "A twelve-hour one-way journey from Auckland to Paihia via the west coast, finishing in the Bay of Islands rather than returning south.",
      "Arrive in Paihia with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 34900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 24400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "auckland-to-rotorua-via-hobbiton-waitomo",
    "code": "KGT39",
    "title": "Auckland to Rotorua via Hobbiton & Waitomo",
    "destination": "Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Rotorua",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A thirteen-hour one-way route from Auckland to Rotorua via both Hobbiton and Waitomo, ending the day in Rotorua.",
    "priceFromCents": 44900,
    "heroImage": "/images/brand/Glow-Worms.jpg",
    "gallery": [
      "/images/brand/Glow-Worms.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Rotorua",
      "Route: Auckland to Rotorua",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A thirteen-hour one-way route from Auckland to Rotorua via both Hobbiton and Waitomo, ending the day in Rotorua.",
      "Arrive in Rotorua with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 44900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 31400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "auckland-to-rotorua-via-hobbiton-movie-set",
    "code": "KGT40",
    "title": "Auckland to Rotorua via Hobbiton Movie Set",
    "destination": "Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Rotorua",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A nine-hour one-way journey from Auckland to Rotorua with a Hobbiton Movie Set visit on the way.",
    "priceFromCents": 32900,
    "heroImage": "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
    "gallery": [
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Rotorua",
      "Route: Auckland to Rotorua",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A nine-hour one-way journey from Auckland to Rotorua with a Hobbiton Movie Set visit on the way.",
      "Arrive in Rotorua with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 32900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 23000,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "auckland-to-rotorua-via-hobbiton-movie-set-and-wai-o-tapu",
    "code": "KGT41",
    "title": "Auckland to Rotorua via Hobbiton Movie Set and Wai-O-Tapu",
    "destination": "Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Rotorua",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A nine-hour one-way from Auckland to Rotorua via Hobbiton, with Wai-O-Tapu included before arrival in Rotorua.",
    "priceFromCents": 42900,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Rotorua",
      "Route: Auckland to Rotorua",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A nine-hour one-way from Auckland to Rotorua via Hobbiton, with Wai-O-Tapu included before arrival in Rotorua.",
      "Arrive in Rotorua with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 42900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 30000,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "auckland-to-rotorua-via-waitomo-caves",
    "code": "KGT42",
    "title": "Auckland to Rotorua via Waitomo Caves",
    "destination": "Rotorua",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Auckland to Rotorua",
    "pickup": "Pickup from central Auckland accommodation or nominated meeting point",
    "summary": "A nine-hour one-way from Auckland to Rotorua with Waitomo caves as the featured stop en route.",
    "priceFromCents": 30900,
    "heroImage": "/images/brand/Glow-Worms.jpg",
    "gallery": [
      "/images/brand/Glow-Worms.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Rotorua",
      "Route: Auckland to Rotorua",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Auckland with your local driver-guide and head toward Rotorua.",
      "A nine-hour one-way from Auckland to Rotorua with Waitomo caves as the featured stop en route.",
      "Arrive in Rotorua with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 30900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 21600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-franz-josef-via-hokitika",
    "code": "KGT43",
    "title": "Christchurch to Franz Josef via Hokitika",
    "destination": "Franz Josef",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Franz Josef",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "A twelve-hour road journey from Christchurch to Franz Josef via Hokitika, crossing to the West Coast in one direction.",
    "priceFromCents": 29000,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Franz Josef",
      "Route: Christchurch to Franz Josef",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Franz Josef.",
      "A twelve-hour road journey from Christchurch to Franz Josef via Hokitika, crossing to the West Coast in one direction.",
      "Arrive in Franz Josef with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-franz-josef-via-hokitika-including-tranzalpine-train",
    "code": "KGT44",
    "title": "Christchurch to Franz Josef via Hokitika including TranzAlpine Train",
    "destination": "Franz Josef",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Franz Josef",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "A twelve-hour Christchurch to Franz Josef one-way via Hokitika, with the TranzAlpine train included on this variant.",
    "priceFromCents": 56500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Franz Josef",
      "Route: Christchurch to Franz Josef",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Franz Josef.",
      "A twelve-hour Christchurch to Franz Josef one-way via Hokitika, with the TranzAlpine train included on this variant.",
      "Arrive in Franz Josef with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 56500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 39600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-franz-josef-via-hokitika-including-tranzalpine-train-scenic-plus",
    "code": "KGT45",
    "title": "Christchurch to Franz Josef via Hokitika including TranzAlpine Train (Scenic Plus)",
    "destination": "Franz Josef",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Franz Josef",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "The Franz Josef one-way from Christchurch via Hokitika with the TranzAlpine Scenic Plus carriage upgrade.",
    "priceFromCents": 84500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Franz Josef",
      "Route: Christchurch to Franz Josef",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Franz Josef.",
      "The Franz Josef one-way from Christchurch via Hokitika with the TranzAlpine Scenic Plus carriage upgrade.",
      "Arrive in Franz Josef with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 84500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 59100,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-greymouth",
    "code": "KGT46",
    "title": "Christchurch to Greymouth",
    "destination": "Greymouth",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Greymouth",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "A six-hour one-way from Christchurch to Greymouth across the main divide to the West Coast.",
    "priceFromCents": 17900,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Greymouth",
      "Route: Christchurch to Greymouth",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Greymouth.",
      "A six-hour one-way from Christchurch to Greymouth across the main divide to the West Coast.",
      "Arrive in Greymouth with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 17900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 12500,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-mt-cook-via-lake-tekapo",
    "code": "KGT47",
    "title": "Christchurch to Mt Cook via Lake Tekapo",
    "destination": "Mount Cook",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Mount Cook",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "A six-hour one-way from Christchurch to Mount Cook via Lake Tekapo — distinct from the return Mount Cook and Tekapo day.",
    "priceFromCents": 23500,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Mount Cook",
      "Route: Christchurch to Mount Cook",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Mount Cook.",
      "A six-hour one-way from Christchurch to Mount Cook via Lake Tekapo — distinct from the return Mount Cook and Tekapo day.",
      "Arrive in Mount Cook with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 23500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 16400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-queenstown-via-mt-cook-tekapo",
    "code": "KGT48",
    "title": "Christchurch to Queenstown via Mt Cook & Tekapo",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Queenstown",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "One-way shared sightseeing journey from Christchurch to Queenstown via Mount Cook and Lake Tekapo.",
    "priceFromCents": 39900,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Christchurch to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Queenstown.",
      "One-way shared sightseeing journey from Christchurch to Queenstown via Mount Cook and Lake Tekapo.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 39900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 27900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "christchurch-to-tekapo",
    "code": "KGT49",
    "title": "Christchurch to Tekapo",
    "destination": "Lake Tekapo",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Christchurch to Lake Tekapo",
    "pickup": "Pickup from central Christchurch accommodation or nominated meeting point",
    "summary": "A four-hour one-way from Christchurch to Lake Tekapo, finishing at the lake rather than returning the same day.",
    "priceFromCents": 19900,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Lake Tekapo",
      "Route: Christchurch to Lake Tekapo",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Christchurch with your local driver-guide and head toward Lake Tekapo.",
      "A four-hour one-way from Christchurch to Lake Tekapo, finishing at the lake rather than returning the same day.",
      "Arrive in Lake Tekapo with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 19900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 13900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "dunedin-to-invercargill-via-the-catlins",
    "code": "KGT50",
    "title": "Dunedin to Invercargill via the Catlins",
    "destination": "Invercargill",
    "category": "wildlife",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Dunedin to Invercargill",
    "pickup": "Pickup from central Dunedin accommodation or nominated meeting point",
    "summary": "A nine-hour one-way from Dunedin to Invercargill along the Catlins coast, finishing in Southland.",
    "priceFromCents": 25000,
    "heroImage": "/images/tours/akaroa-swim-with-dolphins/7395a4_1a02f42d6b2644dc9b4e68d5375a357f-mv2_3.jpg",
    "gallery": [
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-swim-with-dolphins/7395a4_1a02f42d6b2644dc9b4e68d5375a357f-mv2_3.jpg",
      "/images/tours/kaikoura-swim-with-dolphins/7395a4_7ff49a1ca4064f1e8db50171ee3a807a-mv2_2.jpg",
      "/images/tours/christchurch-antarctic-centre/7395a4_04000ab4dbb84261878ebb61fc3398f1-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Invercargill",
      "Route: Dunedin to Invercargill",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Dunedin with your local driver-guide and head toward Invercargill.",
      "A nine-hour one-way from Dunedin to Invercargill along the Catlins coast, finishing in Southland.",
      "Arrive in Invercargill with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 25000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 17500,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "dunedin-to-queenstown-including-taieri-gorge-train",
    "code": "KGT51",
    "title": "Dunedin to Queenstown Including Taieri Gorge Train",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Dunedin to Queenstown",
    "pickup": "Pickup from central Dunedin accommodation or nominated meeting point",
    "summary": "A nine-hour one-way from Dunedin to Queenstown with the Taieri Gorge train included on this itinerary.",
    "priceFromCents": 29900,
    "heroImage": "/images/brand/Railway3.jpg",
    "gallery": [
      "/images/brand/Railway3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/brand/Queens.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Dunedin to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Dunedin with your local driver-guide and head toward Queenstown.",
      "A nine-hour one-way from Dunedin to Queenstown with the Taieri Gorge train included on this itinerary.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "dunedin-to-te-anau-via-the-catlins",
    "code": "KGT52",
    "title": "Dunedin to Te Anau via The Catlins",
    "destination": "Te Anau",
    "category": "wildlife",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Dunedin to Te Anau",
    "pickup": "Pickup from central Dunedin accommodation or nominated meeting point",
    "summary": "An eleven-hour one-way from Dunedin to Te Anau via the Catlins, arriving at the Fiordland gateway.",
    "priceFromCents": 29000,
    "heroImage": "/images/tours/akaroa-swim-with-dolphins/7395a4_1a02f42d6b2644dc9b4e68d5375a357f-mv2_3.jpg",
    "gallery": [
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-swim-with-dolphins/7395a4_1a02f42d6b2644dc9b4e68d5375a357f-mv2_3.jpg",
      "/images/tours/kaikoura-swim-with-dolphins/7395a4_7ff49a1ca4064f1e8db50171ee3a807a-mv2_2.jpg",
      "/images/tours/christchurch-antarctic-centre/7395a4_04000ab4dbb84261878ebb61fc3398f1-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Te Anau",
      "Route: Dunedin to Te Anau",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Dunedin with your local driver-guide and head toward Te Anau.",
      "An eleven-hour one-way from Dunedin to Te Anau via the Catlins, arriving at the Fiordland gateway.",
      "Arrive in Te Anau with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "franz-josef-to-christchurch-via-hokitika",
    "code": "KGT53",
    "title": "Franz Josef to Christchurch via Hokitika",
    "destination": "Christchurch",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Franz Josef to Christchurch",
    "pickup": "Pickup from central Franz Josef accommodation or nominated meeting point",
    "summary": "A twelve-hour reverse West Coast road journey from Franz Josef to Christchurch via Hokitika.",
    "priceFromCents": 29000,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Franz Josef to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Franz Josef with your local driver-guide and head toward Christchurch.",
      "A twelve-hour reverse West Coast road journey from Franz Josef to Christchurch via Hokitika.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "franz-josef-to-christchurch-via-hokitika-including-tranzalpine-train",
    "code": "KGT54",
    "title": "Franz Josef to Christchurch via Hokitika including TranzAlpine Train",
    "destination": "Christchurch",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Franz Josef to Christchurch",
    "pickup": "Pickup from central Franz Josef accommodation or nominated meeting point",
    "summary": "Franz Josef to Christchurch via Hokitika with the TranzAlpine train included on the eastbound crossing.",
    "priceFromCents": 56500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Franz Josef to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Franz Josef with your local driver-guide and head toward Christchurch.",
      "Franz Josef to Christchurch via Hokitika with the TranzAlpine train included on the eastbound crossing.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 56500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 39600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "franz-josef-to-christchurch-via-hokitika-including-tranzalpine-train-scenic-plus",
    "code": "KGT55",
    "title": "Franz Josef to Christchurch via Hokitika including TranzAlpine Train (Scenic Plus)",
    "destination": "Christchurch",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Franz Josef to Christchurch",
    "pickup": "Pickup from central Franz Josef accommodation or nominated meeting point",
    "summary": "The eastbound Franz Josef to Christchurch one-way via Hokitika with the TranzAlpine Scenic Plus upgrade.",
    "priceFromCents": 84500,
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
    "gallery": [
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Franz Josef to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Franz Josef with your local driver-guide and head toward Christchurch.",
      "The eastbound Franz Josef to Christchurch one-way via Hokitika with the TranzAlpine Scenic Plus upgrade.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 84500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 59100,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "franz-josef-to-greymouth-via-hokitika",
    "code": "KGT56",
    "title": "Franz Josef to Greymouth via Hokitika",
    "destination": "Greymouth",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Franz Josef to Greymouth",
    "pickup": "Pickup from central Franz Josef accommodation or nominated meeting point",
    "summary": "A six-hour northbound West Coast one-way from Franz Josef to Greymouth via Hokitika.",
    "priceFromCents": 14900,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Greymouth",
      "Route: Franz Josef to Greymouth",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Franz Josef with your local driver-guide and head toward Greymouth.",
      "A six-hour northbound West Coast one-way from Franz Josef to Greymouth via Hokitika.",
      "Arrive in Greymouth with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 14900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 10400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "franz-josef-to-queenstown-via-wanaka",
    "code": "KGT57",
    "title": "Franz Josef to Queenstown via Wanaka",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Franz Josef to Queenstown",
    "pickup": "Pickup from central Franz Josef accommodation or nominated meeting point",
    "summary": "A twelve-hour one-way from Franz Josef to Queenstown via Wānaka, crossing from glacier country into Central Otago.",
    "priceFromCents": 29000,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Franz Josef to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Franz Josef with your local driver-guide and head toward Queenstown.",
      "A twelve-hour one-way from Franz Josef to Queenstown via Wānaka, crossing from glacier country into Central Otago.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "franz-josef-to-wanaka",
    "code": "KGT58",
    "title": "Franz Josef to Wanaka",
    "destination": "Wānaka",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Franz Josef to Wānaka",
    "pickup": "Pickup from central Franz Josef accommodation or nominated meeting point",
    "summary": "A twelve-hour one-way from Franz Josef to Wānaka, finishing at the lake rather than continuing to Queenstown.",
    "priceFromCents": 29000,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Wānaka",
      "Route: Franz Josef to Wānaka",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Franz Josef with your local driver-guide and head toward Wānaka.",
      "A twelve-hour one-way from Franz Josef to Wānaka, finishing at the lake rather than continuing to Queenstown.",
      "Arrive in Wānaka with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "greymouth-to-christchurch",
    "code": "KGT59",
    "title": "Greymouth to Christchurch",
    "destination": "Christchurch",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Greymouth to Christchurch",
    "pickup": "Pickup from central Greymouth accommodation or nominated meeting point",
    "summary": "A five-hour eastbound one-way from Greymouth to Christchurch across the Southern Alps.",
    "priceFromCents": 17900,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Greymouth to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Greymouth with your local driver-guide and head toward Christchurch.",
      "A five-hour eastbound one-way from Greymouth to Christchurch across the Southern Alps.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 17900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 12500,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "greymouth-to-franz-josef-via-hokitika",
    "code": "KGT60",
    "title": "Greymouth to Franz Josef via Hokitika",
    "destination": "Franz Josef",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Greymouth to Franz Josef",
    "pickup": "Pickup from central Greymouth accommodation or nominated meeting point",
    "summary": "A six-hour southbound West Coast one-way from Greymouth to Franz Josef via Hokitika.",
    "priceFromCents": 14900,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Franz Josef",
      "Route: Greymouth to Franz Josef",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Greymouth with your local driver-guide and head toward Franz Josef.",
      "A six-hour southbound West Coast one-way from Greymouth to Franz Josef via Hokitika.",
      "Arrive in Franz Josef with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 14900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 10400,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "invercargill-to-dunedin-via-the-catlins",
    "code": "KGT61",
    "title": "Invercargill to Dunedin via the Catlins",
    "destination": "Dunedin",
    "category": "wildlife",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Invercargill to Dunedin",
    "pickup": "Pickup from central Invercargill accommodation or nominated meeting point",
    "summary": "A nine-hour reverse Catlins one-way from Invercargill to Dunedin along the southern coast.",
    "priceFromCents": 25000,
    "heroImage": "/images/brand/Hero-Ocean-Alps.jpg",
    "gallery": [
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-swim-with-dolphins/7395a4_1a02f42d6b2644dc9b4e68d5375a357f-mv2_3.jpg",
      "/images/tours/kaikoura-swim-with-dolphins/7395a4_7ff49a1ca4064f1e8db50171ee3a807a-mv2_2.jpg",
      "/images/tours/christchurch-antarctic-centre/7395a4_04000ab4dbb84261878ebb61fc3398f1-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Dunedin",
      "Route: Invercargill to Dunedin",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Invercargill with your local driver-guide and head toward Dunedin.",
      "A nine-hour reverse Catlins one-way from Invercargill to Dunedin along the southern coast.",
      "Arrive in Dunedin with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 25000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 17500,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "middlemarch-to-queenstown",
    "code": "KGT62",
    "title": "Middlemarch to Queenstown",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Middlemarch to Queenstown",
    "pickup": "Pickup from central Middlemarch accommodation or nominated meeting point",
    "summary": "A six-hour one-way from Middlemarch to Queenstown, often used with Taieri Gorge train connections.",
    "priceFromCents": 19000,
    "heroImage": "/images/brand/Queenstown-NZ.jpg",
    "gallery": [
      "/images/brand/Queenstown-NZ.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Middlemarch to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Middlemarch with your local driver-guide and head toward Queenstown.",
      "A six-hour one-way from Middlemarch to Queenstown, often used with Taieri Gorge train connections.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 19000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 13300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "mt-cook-to-christchurch-via-lake-tekapo",
    "code": "KGT63",
    "title": "Mt Cook to Christchurch via Lake Tekapo",
    "destination": "Christchurch",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Mount Cook to Christchurch",
    "pickup": "Pickup from central Mount Cook accommodation or nominated meeting point",
    "summary": "A five-hour one-way from Mount Cook to Christchurch via Lake Tekapo, reversing the westbound alpine transfer.",
    "priceFromCents": 19000,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Mount Cook to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Mount Cook with your local driver-guide and head toward Christchurch.",
      "A five-hour one-way from Mount Cook to Christchurch via Lake Tekapo, reversing the westbound alpine transfer.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 19000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 13300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "mt-cook-to-queenstown",
    "code": "KGT64",
    "title": "Mt Cook to Queenstown",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Mount Cook to Queenstown",
    "pickup": "Pickup from central Mount Cook accommodation or nominated meeting point",
    "summary": "A four-hour guided one-way from Mount Cook to Queenstown through Mackenzie and Central Otago country.",
    "priceFromCents": 18000,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Mount Cook to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Mount Cook with your local driver-guide and head toward Queenstown.",
      "A four-hour guided one-way from Mount Cook to Queenstown through Mackenzie and Central Otago country.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 18000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 12600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "paihia-to-auckland-via-east-coast",
    "code": "KGT65",
    "title": "Paihia to Auckland via East Coast",
    "destination": "Auckland",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Paihia to Auckland",
    "pickup": "Pickup from central Paihia accommodation or nominated meeting point",
    "summary": "A twelve-hour southbound one-way from the Bay of Islands to Auckland via the east coast, with an optional Hole in the Rock start.",
    "priceFromCents": 20900,
    "heroImage": "/images/brand/Beach.jpg",
    "gallery": [
      "/images/brand/Beach.jpg",
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-day-tour/7395a4_c62be8d813304068aa408445435a71f2-mv2_4.jpg",
      "/images/brand/Viaduct.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Auckland",
      "Route: Paihia to Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Paihia with your local driver-guide and head toward Auckland.",
      "A twelve-hour southbound one-way from the Bay of Islands to Auckland via the east coast, with an optional Hole in the Rock start.",
      "Arrive in Auckland with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 20900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 14600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-christchurch-via-mt-cook-lake-tekapo",
    "code": "KGT66",
    "title": "Queenstown to Christchurch via Mt Cook & Lake Tekapo",
    "destination": "Christchurch",
    "category": "adventure",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Christchurch",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A thirteen-hour one-way from Queenstown to Christchurch via Mount Cook and Lake Tekapo — the reverse alpine sightseeing journey.",
    "priceFromCents": 39500,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Queenstown to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Christchurch.",
      "A thirteen-hour one-way from Queenstown to Christchurch via Mount Cook and Lake Tekapo — the reverse alpine sightseeing journey.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 39500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 27600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-dunedin-including-taieri-gorge-train",
    "code": "KGT67",
    "title": "Queenstown to Dunedin Including Taieri Gorge Train",
    "destination": "Dunedin",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Dunedin",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "An eight-hour one-way from Queenstown to Dunedin with the Taieri Gorge train included on this itinerary.",
    "priceFromCents": 29900,
    "heroImage": "/images/brand/Railway3.jpg",
    "gallery": [
      "/images/brand/Railway3.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/brand/Queens.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Dunedin",
      "Route: Queenstown to Dunedin",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Dunedin.",
      "An eight-hour one-way from Queenstown to Dunedin with the Taieri Gorge train included on this itinerary.",
      "Arrive in Dunedin with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Scenic rail sector"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20900,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-franz-josef-via-wanaka",
    "code": "KGT68",
    "title": "Queenstown to Franz Josef via Wanaka",
    "destination": "Franz Josef",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Franz Josef",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A twelve-hour one-way from Queenstown to Franz Josef via Wānaka, finishing on the glacier coast.",
    "priceFromCents": 29000,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Franz Josef",
      "Route: Queenstown to Franz Josef",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Franz Josef.",
      "A twelve-hour one-way from Queenstown to Franz Josef via Wānaka, finishing on the glacier coast.",
      "Arrive in Franz Josef with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-middlemarch",
    "code": "KGT69",
    "title": "Queenstown to Middlemarch",
    "destination": "Middlemarch",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Middlemarch",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A five-hour one-way from Queenstown to Middlemarch, useful for connecting with the Taieri Gorge railway.",
    "priceFromCents": 19000,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/brand/Queenstown-NZ.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Middlemarch",
      "Route: Queenstown to Middlemarch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Middlemarch.",
      "A five-hour one-way from Queenstown to Middlemarch, useful for connecting with the Taieri Gorge railway.",
      "Arrive in Middlemarch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 19000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 13300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-mt-cook",
    "code": "KGT70",
    "title": "Queenstown to Mt Cook",
    "destination": "Mount Cook",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Mount Cook",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A five-hour one-way from Queenstown to Mount Cook, distinct from the return Mount Cook day tours.",
    "priceFromCents": 22500,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/brand/Queens.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Mount Cook",
      "Route: Queenstown to Mount Cook",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Mount Cook.",
      "A five-hour one-way from Queenstown to Mount Cook, distinct from the return Mount Cook day tours.",
      "Arrive in Mount Cook with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 22500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 15700,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-te-anau-via-milford-sound-tour-cruise-picnic-lunch",
    "code": "KGT71",
    "title": "Queenstown to Te Anau via Milford Sound Tour, Cruise & Picnic Lunch",
    "destination": "Te Anau",
    "category": "wine-food",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Te Anau",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A ten-hour one-way from Queenstown to Te Anau via Milford Sound, with cruise and picnic lunch, finishing in Te Anau.",
    "priceFromCents": 36900,
    "heroImage": "/images/brand/hero-aotearoa.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Te Anau",
      "Route: Queenstown to Te Anau",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Te Anau.",
      "A ten-hour one-way from Queenstown to Te Anau via Milford Sound, with cruise and picnic lunch, finishing in Te Anau.",
      "Arrive in Te Anau with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary",
      "Scenic cruise ticket"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 36900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 25800,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-tekapo-via-mt-cook",
    "code": "KGT72",
    "title": "Queenstown to Tekapo via Mt Cook",
    "destination": "Lake Tekapo",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Lake Tekapo",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A nine-hour one-way from Queenstown to Lake Tekapo via Mount Cook, ending at the Mackenzie lake.",
    "priceFromCents": 38000,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Lake Tekapo",
      "Route: Queenstown to Lake Tekapo",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Lake Tekapo.",
      "A nine-hour one-way from Queenstown to Lake Tekapo via Mount Cook, ending at the Mackenzie lake.",
      "Arrive in Lake Tekapo with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 38000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 26600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "queenstown-to-wanaka-one-way",
    "code": "KGT73",
    "title": "Queenstown to Wanaka One Way",
    "destination": "Wānaka",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Queenstown to Wānaka",
    "pickup": "Pickup from central Queenstown accommodation or nominated meeting point",
    "summary": "A two-hour scenic one-way from Queenstown to Wānaka — distinct from the return Wānaka sightseeing day.",
    "priceFromCents": 14000,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/brand/Queenstown-NZ.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Wānaka",
      "Route: Queenstown to Wānaka",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Queenstown with your local driver-guide and head toward Wānaka.",
      "A two-hour scenic one-way from Queenstown to Wānaka — distinct from the return Wānaka sightseeing day.",
      "Arrive in Wānaka with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 14000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 9800,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "rotorua-to-auckland-via-taupo-hamilton-gardens",
    "code": "KGT74",
    "title": "Rotorua to Auckland via Taupo & Hamilton Gardens",
    "destination": "Auckland",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Rotorua to Auckland",
    "pickup": "Pickup from central Rotorua accommodation or nominated meeting point",
    "summary": "An eleven-hour northbound one-way from Rotorua to Auckland via Taupō and Hamilton Gardens.",
    "priceFromCents": 30900,
    "heroImage": "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
    "gallery": [
      "/images/tours/christchurch-city-sightseeing/7395a4_2cd55979bd624834882cf8caa4f09392-mv2_1.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg",
      "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
      "/images/brand/Railway3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Auckland",
      "Route: Rotorua to Auckland",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Rotorua with your local driver-guide and head toward Auckland.",
      "An eleven-hour northbound one-way from Rotorua to Auckland via Taupō and Hamilton Gardens.",
      "Arrive in Auckland with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 30900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 21600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "te-anau-to-dunedin-via-the-catlins",
    "code": "KGT75",
    "title": "Te Anau to Dunedin via the Catlins",
    "destination": "Dunedin",
    "category": "wildlife",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Te Anau to Dunedin",
    "pickup": "Pickup from central Te Anau accommodation or nominated meeting point",
    "summary": "An eleven-hour reverse Catlins one-way from Te Anau to Dunedin along the southern coast.",
    "priceFromCents": 29000,
    "heroImage": "/images/brand/Hero-Ocean-Alps.jpg",
    "gallery": [
      "/images/brand/Hero-Ocean-Alps.jpg",
      "/images/tours/akaroa-swim-with-dolphins/7395a4_1a02f42d6b2644dc9b4e68d5375a357f-mv2_3.jpg",
      "/images/tours/kaikoura-swim-with-dolphins/7395a4_7ff49a1ca4064f1e8db50171ee3a807a-mv2_2.jpg",
      "/images/tours/christchurch-antarctic-centre/7395a4_04000ab4dbb84261878ebb61fc3398f1-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Dunedin",
      "Route: Te Anau to Dunedin",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Te Anau with your local driver-guide and head toward Dunedin.",
      "An eleven-hour reverse Catlins one-way from Te Anau to Dunedin along the southern coast.",
      "Arrive in Dunedin with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "te-anau-to-queenstown-via-milford-sound-premium-tour-with-cruise-picnic-lunch",
    "code": "KGT76",
    "title": "Te Anau to Queenstown via Milford Sound Premium Tour with Cruise & Picnic Lunch",
    "destination": "Queenstown",
    "category": "wine-food",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Te Anau to Queenstown",
    "pickup": "Pickup from central Te Anau accommodation or nominated meeting point",
    "summary": "A ten-hour one-way from Te Anau to Queenstown via Milford Sound, with cruise and picnic lunch, finishing in New Zealand.",
    "priceFromCents": 36900,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/hero-aotearoa.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Te Anau to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Te Anau with your local driver-guide and head toward Queenstown.",
      "A ten-hour one-way from Te Anau to Queenstown via Milford Sound, with cruise and picnic lunch, finishing in New Zealand.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup",
      "Lunch included as per itinerary",
      "Scenic cruise ticket"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 36900,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 25800,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "tekapo-to-christchurch",
    "code": "KGT77",
    "title": "Tekapo to Christchurch",
    "destination": "Christchurch",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Lake Tekapo to Christchurch",
    "pickup": "Pickup from central Lake Tekapo accommodation or nominated meeting point",
    "summary": "A three-hour one-way from Lake Tekapo to Christchurch, reversing the Christchurch to Tekapo transfer.",
    "priceFromCents": 16500,
    "heroImage": "/images/general/arthurs-pass-landscape.jpg",
    "gallery": [
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/brand/Queens.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Christchurch",
      "Route: Lake Tekapo to Christchurch",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Lake Tekapo with your local driver-guide and head toward Christchurch.",
      "A three-hour one-way from Lake Tekapo to Christchurch, reversing the Christchurch to Tekapo transfer.",
      "Arrive in Christchurch with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 16500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 11600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "tekapo-to-mt-cook",
    "code": "KGT78",
    "title": "Tekapo to Mt Cook",
    "destination": "Mount Cook",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Lake Tekapo to Mount Cook",
    "pickup": "Pickup from central Lake Tekapo accommodation or nominated meeting point",
    "summary": "A four-hour sightseeing one-way from Lake Tekapo to Mount Cook — not the short point-to-point transfer.",
    "priceFromCents": 16500,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/brand/Queens.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Mount Cook",
      "Route: Lake Tekapo to Mount Cook",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Lake Tekapo with your local driver-guide and head toward Mount Cook.",
      "A four-hour sightseeing one-way from Lake Tekapo to Mount Cook — not the short point-to-point transfer.",
      "Arrive in Mount Cook with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 16500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 11600,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "tekapo-to-queenstown-via-mt-cook",
    "code": "KGT79",
    "title": "Tekapo to Queenstown via Mt Cook",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Lake Tekapo to Queenstown",
    "pickup": "Pickup from central Lake Tekapo accommodation or nominated meeting point",
    "summary": "A nine-hour one-way from Lake Tekapo to Queenstown via Mount Cook, reversing the Queenstown to Tekapo journey.",
    "priceFromCents": 34500,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Lake Tekapo to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Lake Tekapo with your local driver-guide and head toward Queenstown.",
      "A nine-hour one-way from Lake Tekapo to Queenstown via Mount Cook, reversing the Queenstown to Tekapo journey.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 34500,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 24200,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "wanaka-to-franz-josef-small-group-tour",
    "code": "KGT80",
    "title": "Wanaka to Franz Josef Small Group Tour",
    "destination": "Franz Josef",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Wānaka to Franz Josef",
    "pickup": "Pickup from central Wānaka accommodation or nominated meeting point",
    "summary": "An eight-hour one-way from Wānaka to Franz Josef, reversing the glacier-to-lake crossing.",
    "priceFromCents": 29000,
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
    "gallery": [
      "/images/tours/hanmer-springs-day-tour/7395a4_c8e57abfd73d44bcb2e4a84a3872cf35-mv2_2.jpg",
      "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
      "/images/general/arthurs-pass-landscape.jpg",
      "/images/tours/hanmer-springs-day-tour/7395a4_f7807cd2cf7c467aad101ce9d2c9ff81-mv2_3.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Franz Josef",
      "Route: Wānaka to Franz Josef",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Wānaka with your local driver-guide and head toward Franz Josef.",
      "An eight-hour one-way from Wānaka to Franz Josef, reversing the glacier-to-lake crossing.",
      "Arrive in Franz Josef with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 29000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 20300,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  },
  {
    "slug": "wanaka-to-queenstown",
    "code": "KGT81",
    "title": "Wanaka to Queenstown",
    "destination": "Queenstown",
    "category": "iconic-day-trips",
    "durationLabel": "One way",
    "durationMins": 360,
    "ageRange": "All Ages",
    "startEnd": "Wānaka to Queenstown",
    "pickup": "Pickup from central Wānaka accommodation or nominated meeting point",
    "summary": "A two-hour scenic one-way from Wānaka to Queenstown — the reverse of the Queenstown to Wānaka one-way.",
    "priceFromCents": 14000,
    "heroImage": "/images/brand/Queens.jpg",
    "gallery": [
      "/images/brand/Queens.jpg",
      "/images/brand/Queenstown-NZ.jpg",
      "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg",
      "/images/general/arthurs-pass-landscape.jpg"
    ],
    "highlights": [
      "Guided one way journey featuring Queenstown",
      "Route: Wānaka to Queenstown",
      "Scenic photo stops and local commentary along the way"
    ],
    "itinerary": [
      "Depart Wānaka with your local driver-guide and head toward Queenstown.",
      "A two-hour scenic one-way from Wānaka to Queenstown — the reverse of the Queenstown to Wānaka one-way.",
      "Arrive in Queenstown with drop-off at central accommodation or transport hub."
    ],
    "included": [
      "Local driver-guide",
      "Small-group touring vehicle",
      "Central accommodation pickup"
    ],
    "priceOptions": [
      {
        "key": "adult",
        "label": "Adult",
        "priceCents": 14000,
        "seatsPerUnit": 1
      },
      {
        "key": "child",
        "label": "Child (5–14)",
        "priceCents": 9800,
        "seatsPerUnit": 1
      }
    ],
    "departureTimes": [
      "09:00",
      "13:30"
    ],
    "departureWeekdays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "capacityPerDeparture": 16,
    "featured": false
  }
];

export const toursBySlug: Record<string, Tour> = Object.fromEntries(
  tours.map((t) => [t.slug, t]),
);

export function getTour(slug: string): Tour | undefined {
  return toursBySlug[slug];
}

export const destinations = [
  {
    "slug": "queenstown",
    "name": "Queenstown",
    "status": "active",
    "blurb": "Alpine Icon. Adventure Capital. — Home Base. Lake Wakatipu.",
    "intro": "Queenstown is New Zealand's most recognisable alpine destination, set against the Southern Alps and Lake Wakatipu. Adventure operators, fine dining, mountain tracks and lakeside towns sit minutes apart. Queenstown is also a regional hub connecting Glenorchy, Wanaka, Cromwell and Kingston. Travellers who stay longer and explore beyond the town centre gain a much richer experience than those who rush through.",
    "heroImage": "/images/brand/Queens.jpg"
  },
  {
    "slug": "milford",
    "name": "Milford Sound",
    "status": "active",
    "blurb": "The Icon of Fiordland. — Fiordland National Park",
    "intro": "Southland is New Zealand's southernmost region, defined by vast open landscapes, rugged coastlines, pristine lakes and dramatic wilderness. The region is anchored by Fiordland National Park, one of the largest protected wilderness areas in the world. Milford Sound is one of New Zealand's most recognised natural landmarks. Towering granite cliffs, hanging valleys, waterfalls and deep fjord waters create a landscape that feels dramatic in all weather conditions. Rainy days often enhance the waterfalls and make them more spectacular.",
    "heroImage": "/images/brand/hero-aotearoa.jpg"
  },
  {
    "slug": "christchurch",
    "name": "Canterbury",
    "status": "active",
    "blurb": "Garden City. Mackenzie Country. — Christchurch · Lake Tekapo · East Coast",
    "intro": "Canterbury spans Christchurch, the turquoise Mackenzie lakes and the heritage east coast. The South Island's largest city is a key arrival hub, rebuilt with modern design and green spaces. West toward Lake Tekapo and Aoraki / Mount Cook, the landscape opens into glacial lakes, dark-sky country and alpine scale. South toward Oamaru and Dunedin, Victorian towns, coastal wildlife and slow scenic driving complete the region.",
    "heroImage": "/images/tours/christchurch-city-sightseeing/7395a4_0f0c66ba88ab4145877047056c87fbea-mv2_1.jpg"
  },
  {
    "slug": "westcoast",
    "name": "West Coast",
    "status": "active",
    "blurb": "Raw, Real and Remarkable. — Glaciers. Rainforest. Wild Beaches.",
    "intro": "The West Coast is one of the country's most remote and dramatic regions, stretching along the Tasman Sea and backed by the Southern Alps. This narrow strip of land delivers one of New Zealand's most striking contrasts. Glaciers descend into rainforest, wild beaches meet snow-covered peaks, and weather shapes the landscape daily. The West Coast is not polished or crowded. It is raw, atmospheric and deeply authentic.",
    "heroImage": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg"
  },
  {
    "slug": "marlborough",
    "name": "Marlborough",
    "status": "active",
    "blurb": "Sounds, Sauvignon and Sun. — Picton. Blenheim. Wine Country.",
    "intro": "Picton is the main arrival point for travellers crossing Cook Strait. Set within sheltered bays, Picton offers an immediate sense of calm and coastal beauty. Blenheim is the heart of New Zealand's most famous wine region, internationally recognised for its Sauvignon Blanc. The Marlborough Sounds are a maze of drowned valleys and forested hills, ideal for slow travel, photography and nature experiences.",
    "heroImage": "/images/tours/waipara-wine-trail/7395a4_a8d0c4b3b31947f386f50368b5dfa7b5-mv2_1.jpg"
  },
  {
    "slug": "tasman",
    "name": "Tasman",
    "status": "active",
    "blurb": "Golden Beaches and Creative Sunshine. — Abel Tasman. Golden Bay. Arts & Markets.",
    "intro": "Tasman brings together New Zealand's sunshine capital, a relaxed creative city and the golden coast of Abel Tasman National Park. Arts, markets, cafe culture and easy coastal living sit close to native forest, turquoise water, Golden Bay and Wharariki's wild beach landscapes. It works beautifully as a slower South Island pause between ferry arrivals, wine country and the West Coast.",
    "heroImage": "/images/tours/akaroa-day-tour/7395a4_1eeaa091aa3b4f77b03d91a41ae8743e-mv2_4.jpg"
  },
  {
    "slug": "auckland",
    "name": "Auckland",
    "status": "active",
    "blurb": "International Gateway. Urban Comfort. — Pacific Metropolis. Two Harbours.",
    "intro": "Auckland is New Zealand's largest city and primary international entry point. Built between two harbours, it blends urban sophistication with a strong outdoor lifestyle. Auckland works best as a recovery base after long flights, an introduction to New Zealand's food culture and a launch point for island and coastal excursions. Within short drives, urban life gives way to nature: black-sand surf beaches, rainforest tracks, waterfalls, coastal viewpoints.",
    "heroImage": "/images/brand/Viaduct.jpg"
  },
  {
    "slug": "northland",
    "name": "Northland",
    "status": "active",
    "blurb": "Subtropical New Zealand. — Bay of Islands. Cape Reinga.",
    "intro": "Northland introduces a noticeably different climate and pace. Warmer temperatures, wide bays and historical significance define the region. Travel here feels unhurried. Roads wind along coastlines, towns are small, and the emphasis is on space and simplicity. The Bay of Islands is a collection of sheltered bays and islands, ideal for scenic cruising and coastal relaxation.",
    "heroImage": "/images/brand/Beach.jpg"
  },
  {
    "slug": "rotorua",
    "name": "Rotorua",
    "status": "active",
    "blurb": "Geothermal Power and Living Maori Culture. — Geothermal. Cultural Heartland.",
    "intro": "Rotorua is one of the North Island's most distinctive destinations. Steam vents, bubbling mud and geothermal lakes are part of everyday life. A destination that rewards time and depth. Authentic Maori cultural experiences, geothermal parks and hot springs, forest walks and adventure activities, spa and wellness options. Rotorua's compact layout makes it ideal for families with varied interests, educational and cultural groups, and corporate or incentive travel.",
    "heroImage": "/images/tours/hanmer-springs-day-tour/7395a4_529cbc3a6ae14c5997e962e0245b3268-mv2_4.jpg"
  },
  {
    "slug": "waikato",
    "name": "Waikato & Coromandel",
    "status": "active",
    "blurb": "Mighty River. Hobbits. Coastal Coves. — Hobbiton. Waitomo. Cathedral Cove.",
    "intro": "Rolling green dairy country bisected by New Zealand's longest river, paired with a 400 km Pacific shoreline of white-sand coves, forested headlands and the country's most internationally recognised film set. Two sub-regions that share a map and complement each other beautifully on a single itinerary: Hobbiton and Waitomo inland, Cathedral Cove and Hot Water Beach on the coast.",
    "heroImage": "/images/brand/Glow-Worms.jpg"
  },
  {
    "slug": "taranaki",
    "name": "Taranaki",
    "status": "active",
    "blurb": "Surf Coast Under a Volcano. — Egmont. Surf. Gardens.",
    "intro": "A perfect cone volcano at the centre of a circular surf coast, surrounded by black-sand beaches, Maori-named summits and one of the country's most ambitious provincial art museums.",
    "heroImage": "/images/brand/Hero-Ocean-Alps.jpg"
  },
  {
    "slug": "manawatu",
    "name": "Manawatu-Whanganui",
    "status": "active",
    "blurb": "Tongariro and River Country. — Tongariro. Whanganui River.",
    "intro": "The wild heart of the North Island. Three active volcanoes inside Tongariro National Park (NZ's first), and the Whanganui, the only river in the world with the legal personhood of a person. Lake Taupo sits in a vast volcanic basin nearby, creating a sense of openness and calm that works equally well as a destination or a transition point.",
    "heroImage": "/images/brand/Railway3.jpg"
  },
  {
    "slug": "hawkesbay",
    "name": "Hawke's Bay",
    "status": "active",
    "blurb": "Wine, Architecture and Ease. — Napier. Wineries. Cape Kidnappers.",
    "intro": "Hawke's Bay combines coastal living with food and wine culture. Napier's Art Deco character adds charm, while surrounding vineyards and orchards support a relaxed, sophisticated pace.",
    "heroImage": "/images/tours/waipara-wine-trail/7395a4_e62d70f255354f47b42c80ff4c81ed08-mv2_1.jpg"
  },
  {
    "slug": "gisborne",
    "name": "Gisborne",
    "status": "active",
    "blurb": "Authentic and Uncrowded. — East Cape. Surf. Sunrise.",
    "intro": "Quieter, less commercial. Ideal for travellers wanting authenticity over highlights. The first city in the world to greet each new day, where slow travel and genuine local interaction are the point.",
    "heroImage": "/images/brand/Beach.jpg"
  },
  {
    "slug": "wellington",
    "name": "Wellington",
    "status": "active",
    "blurb": "Capital Culture and Creativity. — Capital. Film. Coffee.",
    "intro": "A compact harbour capital with national museums, a walkable waterfront, and long-standing cafe streets — well suited as a final North Island stop before Cook Strait, with guided Parliament visits and Wētā Workshop tours nearby.",
    "heroImage": "/images/tours/akaroa-day-tour/7395a4_c62be8d813304068aa408445435a71f2-mv2_4.jpg"
  }
] as const;

export const categories = [
  { key: "iconic-day-trips", label: "Iconic Day Trips" },
  { key: "wildlife", label: "Wildlife Encounters" },
  { key: "adventure", label: "Adventure" },
  { key: "wine-food", label: "Wine & Food" },
] as const;
