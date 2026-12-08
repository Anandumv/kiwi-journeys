import { redirect } from "next/navigation";

export default function SouthIslandPage() {
  redirect("/regions?island=south");
}
