export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  excerpt: string;
  coverImage: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "new-zealand-self-drive-holidays",
    title: "New Zealand Self-Drive Holidays: Choosing Your Route & Pace",
    date: "2026-09-07",
    coverImage: "/images/general/arthurs-pass-landscape.jpg",
    excerpt:
      "Choose the island, pace and vehicle around the journey — not around an optimistic map estimate.",
    body: [
      "A good New Zealand self-drive holiday uses fewer overnight bases, allows longer than the map estimate for narrow or winding roads, and leaves space for weather and scenic stops. Seven to nine days usually suits one compact island route; two islands work better with roughly two weeks or more and a carefully planned domestic flight or Cook Strait crossing.",
      "Self-drive works well for travellers comfortable driving on the left who want control over daily stops. It is less suitable when the driver wants to sightsee continuously, when the route relies on frequent one-night stays, or in mid-winter alpine conditions.",
      "For seven to nine days in the North Island, start in Auckland and choose a compact loop through Waitomo, Rotorua and Taupō — or travel north to the Bay of Islands and Northland. For ten to fourteen days in the South Island, connect Christchurch, Lake Tekapo, Aoraki / Mount Cook, Wānaka and Queenstown, adding Fiordland or the West Coast only when available nights protect the longer drives.",
      "Before booking a rental vehicle, check overseas driver licence validity, vehicle luggage capacity, insurance excess, roadside assistance, and whether the rental company permits the car aboard the Cook Strait ferry. Kiwi Globe Tours can coordinate your route, accommodation bases, vehicle class and confirmed activities into one tailored itinerary.",
    ],
  },
  {
    slug: "milford-sound-two-day-itinerary",
    title: "Milford Sound Two-Day Itinerary: Te Anau vs Queenstown",
    date: "2026-09-07",
    coverImage: "/images/brand/hero-aotearoa.jpg",
    excerpt:
      "Use Te Anau to shorten the Milford Road day, or retain Queenstown when your wider South Island holiday makes that base more useful.",
    body: [
      "For a calmer two-day Milford Sound plan, travel from Queenstown to Te Anau on day one, stay overnight by the lake, and take a confirmed Milford Road and fjord cruise on day two. Returning to Te Anau gives the most balanced day; a same-day return to Queenstown is possible on scheduled small-group tours, though it makes for a 12 to 13 hour day.",
      "The Milford Road itself is part of the experience, with stops depending on weather, road conditions and your chosen tour format. Rain is part of Fiordland's drama — bringing hundreds of temporary waterfalls down the granite cliffs — though alpine passes and scenic flights always remain weather-dependent.",
      "When planning Fiordland, avoid placing a tight flight connection on the morning after your Milford Sound day. Confirm your exact cruise product, pickup point, lunch inclusions and cancellation terms in advance.",
    ],
  },
  {
    slug: "new-zealand-ferry-guide",
    title: "New Zealand Ferry Guide: Crossing Cook Strait Between Wellington & Picton",
    date: "2026-09-07",
    coverImage: "/images/tours/akaroa-day-tour/7395a4_1eeaa091aa3b4f77b03d91a41ae8743e-mv2_4.jpg",
    excerpt:
      "Plan Wellington–Picton travel with realistic check-in windows, vehicle rules and useful onward South Island routes.",
    body: [
      "The main passenger ferry connection between New Zealand's North and South Islands crosses Cook Strait between Wellington and Picton, taking roughly three and a half hours. Operators typically advise checking in at least 60 minutes before departure, and travellers with vehicles should verify exact terminal and size requirements.",
      "The crossing fits best when Wellington belongs in your North Island route and your South Island journey continues through Marlborough, Nelson Tasman or down the east coast via Kaikōura to Christchurch. If your next priority is Queenstown or Fiordland on a shorter trip, a domestic flight often preserves more destination time.",
      "Cook Strait is exposed to changeable sea conditions. Keep your arrival day flexible without tight same-day flights, and check whether your rental-car agreement allows ferry crossings or swaps vehicles at the terminal.",
    ],
  },
  {
    slug: "lord-of-the-rings-tours-new-zealand",
    title: "Middle-Earth & Film-Location Journeys in New Zealand",
    date: "2026-09-07",
    coverImage: "/images/tours/city-wine-glenafric-sheep-farm/7395a4_fb68ffdb336e4aca8590e64e56b9127a-mv2_2.jpg",
    excerpt:
      "Hobbiton is one stop — a satisfying film-location journey connects the story with landscapes worth visiting in their own right.",
    body: [
      "Tourism New Zealand records more than 150 filming locations across both islands. Many are natural alpine valleys, parks or private high-country stations rather than preserved sets, so access ranges from guided attractions to remote scenic day tours.",
      "For a seven-day North Island focus, combine Auckland and Hobbiton Movie Set in Matamata with Rotorua's geothermal valleys, Taupō or Tongariro National Park, and Wellington's screen-production experiences and Mount Victoria.",
      "With 12 to 14 days across both islands, pair that North Island route with one South Island cluster: either Canterbury's Mount Sunday (Edoras) or the Southern Lakes around Queenstown, Arrowtown and Glenorchy.",
    ],
  },
  {
    slug: "best-time-to-visit-new-zealand",
    title: "Best Time to Visit New Zealand: Seasons Across Both Islands",
    date: "2026-08-18",
    coverImage: "/images/brand/Queens.jpg",
    excerpt:
      "From long summer beach days in Northland to crisp golden autumns in Central Otago and winter snow in the Southern Alps.",
    body: [
      "New Zealand is a year-round destination, though each season shapes how both islands feel. Summer (December–February) offers long daylight hours ideal for Northland beaches, Abel Tasman, hiking and Milford Sound cruises — book accommodation and popular attractions early.",
      "Autumn (March–May) brings settled weather, lighter crowds and spectacular golden foliage across Arrowtown, Wānaka, Tekapo and Hawke's Bay wine country. Winter (June–August) transforms Queenstown, Mount Cook and Tongariro into alpine snow landscapes and highlights geothermal hot pools in Rotorua and Hanmer Springs.",
      "Spring (September–November) delivers snow-capped peaks alongside blooming gardens, waterfalls at peak flow, and quieter scenic roads before summer arrives.",
    ],
  },
];

export const postsBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
