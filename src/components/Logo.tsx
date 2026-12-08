import Link from "next/link";
import Image from "next/image";

/** Brand mark & Lato wordmark. Honors logoImage override cleanly on light or dark backgrounds. */
export function Logo({
  name,
  logoImage,
  className = "",
  light = false,
}: {
  name: string;
  logoImage?: string | null;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label={name}>
      {logoImage ? (
        <span className={light ? "inline-flex items-center rounded-lg bg-white px-2.5 py-1 shadow-xs" : "inline-flex items-center"}>
          <Image src={logoImage} alt={name} width={160} height={44} className="h-9 w-auto object-contain sm:h-10" />
        </span>
      ) : (
        <>
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden className="shrink-0">
            <circle
              cx="20"
              cy="20"
              r="15"
              className={light ? "stroke-white" : "stroke-[var(--accent)]"}
              strokeWidth="2.4"
            />
            <path
              d="M7 22c4-5 9-7 14-5 4 1.6 8 .5 12-3"
              className={light ? "stroke-[#5ED7FF]" : "stroke-[var(--secondary)]"}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <span className={`font-display text-xl font-black tracking-tight ${light ? "text-white" : "text-[var(--accent)]"}`}>
            {name}
          </span>
        </>
      )}
    </Link>
  );
}
