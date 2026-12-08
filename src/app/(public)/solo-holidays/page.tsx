import { TravelStyleView } from "@/components/TravelStyleView";

const data = {
  "title": "Travelling solo",
  "subtitle": "Join a scheduled group for a day in the mountains or on the coast.",
  "note": "Choose one guest when checking dates. If you need a particular pickup point, ask before booking.",
  "pattern": "arthur|kaikoura|tekapo",
  "image": "/images/tours/arthurs-pass-tranzalpine/arthurs-pass-alps.jpg",
  "caption": "Southern Alps"
};

export const metadata = { title: data.title, description: data.subtitle };

export default function Page() {
  return <TravelStyleView data={data} />;
}
