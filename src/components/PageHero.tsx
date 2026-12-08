import Image from "next/image";
import styles from "./PageHero.module.css";

export function PageHero({
  title,
  subtitle,
  eyebrow,
  image = "/images/general/arthurs-pass-landscape.jpg",
  caption = "Aotearoa, New Zealand",
  plain = false,
  compact = false,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image?: string;
  caption?: string;
  plain?: boolean;
  compact?: boolean;
}) {
  if (plain) {
    return (
      <section className={styles.hero} aria-labelledby="page-heading">
        <header className={styles.mast} style={{ borderBottom: "none" }}>
          {eyebrow && <p className={styles.top}>{eyebrow}</p>}
          <h1 id="page-heading" className={`${styles.title} ${eyebrow ? "mt-1.5" : ""}`}>
            {title}
          </h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
      </section>
    );
  }
  return (
    <section className={compact ? `${styles.hero} ${styles.compact}` : styles.hero} aria-labelledby="page-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          {eyebrow ? <p className={styles.top}>{eyebrow}</p> : <span />}
          <div className={styles.body}>
            <h1 id="page-heading" className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          <span />
        </div>
        <div className={styles.media}>
          <Image src={image} alt={caption} fill priority sizes="(max-width: 800px) 100vw, 58vw" className={styles.image} />
        </div>
      </div>
    </section>
  );
}
