import { ViewTransition } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { getSiteSettings } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const s = await getSiteSettings();
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:border-2 focus:border-[var(--accent)] focus:bg-[var(--bg)] focus:px-5 focus:py-3 focus:text-[var(--fg)]"
      >
        Skip to content
      </a>
      <Header name={s.name} logoImage={s.logoImage} nav={s.nav} phone={s.phone} phoneHref={s.phoneHref} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ViewTransition default="page-fade">{children}</ViewTransition>
      </main>
      <Footer
        name={s.name}
        logoImage={s.logoImage}
        footerTagline={s.footerTagline}
        tagline={s.tagline}
        phone={s.phone}
        phoneHref={s.phoneHref}
        email={s.email}
        address={s.address}
        social={s.social as Record<string, string>}
      />
    </div>
  );
}
