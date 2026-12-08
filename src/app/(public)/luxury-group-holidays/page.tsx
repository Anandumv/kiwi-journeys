import { TravelStyleView } from "@/components/TravelStyleView";

const data = {
  "title": "Private group trips",
  "subtitle": "Choose a route for your group and ask for a private departure.",
  "note": "Include your headcount, pickup point and any access needs. Vehicle capacity varies by departure.",
  "pattern": "wine|hanmer|akaroa",
  "image": "/images/tours/waipara-wine-trail/7395a4_a8d0c4b3b31947f386f50368b5dfa7b5-mv2_1.jpg",
  "caption": "Canterbury Wine Country"
};

export const metadata = { title: data.title, description: data.subtitle };

export default function Page() {
  return <TravelStyleView data={data} />;
}
