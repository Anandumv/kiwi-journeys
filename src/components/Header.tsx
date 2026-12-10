"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

type NavItem = { href: string; label: string };

const DEFAULT_NAV: NavItem[] = [
  { href: "/tours", label: "Day Tours" },
  { href: "/tours/multi-day-tours", label: "Multi-Day" },
  { href: "/regions", label: "Regions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact us" },
];

const DRAWER_DESCRIPTIONS: Record<string, string> = {
  "/tours": "Small-group day excursions across North & South Islands",
  "/self-drive-tours": "5-to-12-day NZ Tourism style self-drive & fly packages",
  "/tours/multi-day-tours": "Curated multi-day regional journeys & scenic loops",
  "/regions": "Explore key destinations across Aotearoa New Zealand",
  "/private-tours": "Bespoke private vehicles, routes & custom timing",
  "/travel-insights": "Practical local field guides & seasonal notes",
  "/cruise-excursions": "Port-timed shore trips for visiting cruise ships",
  "/about": "Our New Zealand team, standards & values",
  "/faq": "Answers on pickup windows, luggage & cancellations",
  "/contact": "Speak directly with our New Zealand operations team",
};

export function Header({
  name,
  logoImage,
  nav,
  phone,
  phoneHref,
}: {
  name: string;
  logoImage?: string | null;
  nav: NavItem[];
  phone?: string | null;
  phoneHref?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark") setTheme(current);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("kgt-theme", next);
    } catch {
      /* ignore storage restrictions */
    }
  }

  const navLinks = (nav.length > 0 ? nav : DEFAULT_NAV).filter((item) => item.href !== "/");

  return (
    <>
      <header className={styles.chrome}>
        <div className={styles.inner}>
          <div className={styles.brand}>
            <Logo name={name} logoImage={logoImage} light={theme === "dark"} />
          </div>

          <nav aria-label="Main navigation" className={styles.nav}>
            {navLinks.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && !item.href.includes("#") && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.right}>
            <button
              type="button"
              onClick={toggleTheme}
              className={styles.themeToggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <Link href="/private-tours" className={styles.cta}>
              Plan your trip
            </Link>

            <button
              ref={menuButton}
              type="button"
              className={styles.burger}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-navigation" className={styles.drawer}>
          <nav aria-label="Mobile navigation" className={styles.drawerNav}>
            {[
              ...navLinks,
              ...(navLinks.some((i) => i.href === "/self-drive-tours") ? [] : [{ href: "/self-drive-tours", label: "Self-Drive Packages" }]),
              ...(navLinks.some((i) => i.href === "/about") ? [] : [{ href: "/about", label: "About" }]),
              ...(navLinks.some((i) => i.href === "/faq") ? [] : [{ href: "/faq", label: "FAQ" }]),
              ...(navLinks.some((i) => i.href === "/contact") ? [] : [{ href: "/contact", label: "Contact" }]),
            ].map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && !item.href.includes("#") && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`${styles.drawerItem} ${active ? styles.drawerItemActive : ""}`}
                >
                  <div>
                    <div className={styles.drawerTitle}>{item.label}</div>
                    {DRAWER_DESCRIPTIONS[item.href] && (
                      <div className={styles.drawerDesc}>{DRAWER_DESCRIPTIONS[item.href]}</div>
                    )}
                  </div>
                  <span aria-hidden="true" className={styles.drawerArrow}>→</span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.drawerCard}>
            <div className="eyebrow">Speak with a specialist</div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
              Ask about departure availability, luggage space, or custom New Zealand routes.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/private-tours"
                onClick={() => setOpen(false)}
                className="anz-btn anz-btn-solid w-full"
              >
                Plan your trip
              </Link>
              {phone && phoneHref && (
                <a
                  href={phoneHref}
                  className="anz-btn anz-btn-ghost w-full font-mono text-xs"
                >
                  Call {phone}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
