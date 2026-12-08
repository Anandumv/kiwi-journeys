import { TravelStyleView } from "@/components/TravelStyleView";

const data = {
  "title": "Day trips for two",
  "subtitle": "Spend the afternoon in Waipara wine country or take the longer road to Akaroa.",
  "note": "Planning a celebration? Ask about a private departure and time for lunch before booking.",
  "pattern": "waipara|akaroa|hanmer",
  "image": "/images/tours/akaroa-day-tour/7395a4_c62be8d813304068aa408445435a71f2-mv2_3.jpg",
  "caption": "Banks Peninsula Harbour"
};

export const metadata = { title: data.title, description: data.subtitle };

export default function Page() {
  return <TravelStyleView data={data} />;
}
