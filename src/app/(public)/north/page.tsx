import { redirect } from "next/navigation";

export default function NorthIslandPage() {
  redirect("/regions?island=north");
}
