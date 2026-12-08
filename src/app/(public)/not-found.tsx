import Link from "next/link";
import { TaskShell } from "@/components/TaskShell";

export default function NotFound() {
  return (
    <TaskShell
      eyebrow="404 · Page not found"
      title="Off the map"
      intro="That page doesn't exist or has moved. These links will get you back on the road."
    >
      <ul className="divide-y divide-[var(--line)]">
        {[
          ["/tours", "All day tours"],
          ["/regions", "Explore New Zealand regions"],
          ["/private-tours", "Private & tailored trips"],
          ["/contact", "Contact our team"],
        ].map(([href, label]) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex items-center justify-between py-4 text-base font-bold text-[var(--fg)] transition-colors hover:text-[var(--secondary)]"
            >
              <span>{label}</span>
              <span aria-hidden="true" className="text-[var(--fg-dim)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--secondary)]">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </TaskShell>
  );
}
