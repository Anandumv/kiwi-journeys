import { TravelStyleView } from "@/components/TravelStyleView";

const data = {
  "title": "Family day trips",
  "subtitle": "Compare shorter city outings with a full day on the coast.",
  "note": "Tell us the children’s ages and whether you need a child seat or space for a pushchair. Check activity age limits before booking.",
  "pattern": "antarctic|sightseeing|farm",
  "image": "/images/brand/Beach.jpg",
  "caption": "Coastal New Zealand"
};

export const metadata = { title: data.title, description: data.subtitle };

export default function Page() {
  return <TravelStyleView data={data} />;
}
