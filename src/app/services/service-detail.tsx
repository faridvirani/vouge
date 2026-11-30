import processStyles from "./service-process.module.css";
import ProcessSteps from "./process-steps";
import overviewStyles from "./service-overview.module.css";
import reasonStyles from "./service-reasons.module.css";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./web-design/web-design.module.css";

const icons = {
  diamond: "M2 9l5-6h10l5 6-10 12zM2 9h20M7 3l2 6 3 12 3-12 2-6",
  mountains: "m2 17 7-10 5 7m-2-3 3-5 7 11",
  nib: "M12 2 5 13l4 5h6l4-5zM12 2v10m-2 8h4m-5 2h6",
  book: "M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1zm0 0v15",
  box: "m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5M3 7l9 5v10",
  hashtag: "m10 3-4 18M18 3l-4 18M4 9h17M2 15h17",
  screen: "M3 4h18v12H3zM8 21h8m-4-5v5",
  shield: "m12 2 8 4v6c0 4-4 8-8 10-4-2-8-6-8-10V6zM9 12l2 2 4-4",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7z",
  support: "M3 13v-2a9 9 0 0 1 18 0v2M3 12h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2zm-2 7v2h-6",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18",
  cart: "M2 3h3l3 13h11l3-9H6m3 13h.01m9 0h.01",
  layers: "m12 2 10 5-10 5L2 7zm10 10-10 5-10-5m20 5-10 5-10-5",
  grid: "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-2 5 6 6",
  pen: "m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4",
  launch: "M8 16l-2-2c2-6 7-10 15-11-1 8-5 13-11 15zm-1-4H3l4-5 5-1m0 11v4l5-4 1-5M5 17l-2 4 4-2",
  bars: "M4 20v-5h3v5m3 0V9h3v11m3 0V4h3v16",
  document: "M13 19H4V4h15v6M7 8h8m-8 4h4m9 7 2 2m-1-5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  link: "m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 10a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1",
  gear: "M10 3h4l.5 2.4 1.7.9 2.3-1 2 2-1 2.3.9 1.7L22 12v3l-2.4.5-.9 1.7 1 2.3-2 2-2.3-1-1.7.9L13 23h-3l-.5-2.4-1.7-.9-2.3 1-2-2 1-2.3-.9-1.7L2 14v-3l2.4-.5.9-1.7-1-2.3 2-2 2.3 1 1.7-.9z M15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  trend: "M3 20h18M5 16l5-5 4 3 6-8m-5 0h5v5",
  megaphone: "M3 10h5l12-6v16L8 14H3zM6 14l2 6h3l-2-6",
  envelope: "M3 5h18v14H3zM3 6l9 7 9-7",
  bulb: "M8 16c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7zm1 3h6m-5 3h4",
  people: "M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM6 21v-2a6 6 0 0 1 12 0v2M6 9a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm16 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM2 19v-2a4 4 0 0 1 4-4m16 6v-2a4 4 0 0 0-4-4",
  cursor: "m5 3 15 11-7 1-3 6z",
  coins: "M14 5c0 1.7-2.5 3-5.5 3S3 6.7 3 5s2.5-3 5.5-3S14 3.3 14 5zM3 5v10c0 1.7 2.5 3 5.5 3m5.5-13v4M3 10c0 1.7 2.5 3 5.5 3M22 12c0 1.7-2.5 3-5.5 3S11 13.7 11 12s2.5-3 5.5-3 5.5 1.3 5.5 3zM11 12v7c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-7m-11 4c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3",
  target: "M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 8-8m-4 0h4v4",
} as const;

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={icons[name]} />
      </svg>
    </span>
  );
}

export function SectionTitle({ id, label, children }: { id: string; label: string; children: string }) {
  return (
    <>
      <p className={styles.eyebrow}><span aria-hidden="true">{"{●}"}</span> {label}</p>
      <h2 id={id}>{children}</h2>
    </>
  );
}

type DetailCopy = { id: string; title: string; description: string };

export function ServiceHero({ id, title, description, heading, artwork, artworkClass, artworkOverlay, artworkAlt = "", children }: DetailCopy & {
  heading?: ReactNode;
  artwork: string;
  artworkClass?: string;
  artworkAlt?: string;
  artworkOverlay?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 id={id}>{heading ?? title}</h1>
          <p>{description}</p>
          <div className={styles.actions}>
            {children}
          </div>
        </div>
        <div className={`${styles.heroArtwork} ${artworkClass ?? ""}`}>
          <Image src={artwork} alt={artworkAlt} fill preload unoptimized />
          {artworkOverlay}
          <span className={styles.brandMark} aria-hidden="true">
            <Image src="/vouge-logo-icon.png" alt="" width={64} height={64} />
          </span>
        </div>
      </div>
    </section>
  );
}

export function ServiceOverview({ id, title, description, artwork, artworkAlt, benefits }: DetailCopy & {
  artwork: string;
  artworkAlt: string;
  benefits: readonly (readonly [keyof typeof icons, string, string])[];
}) {
  return (
    <section className={overviewStyles.section} aria-labelledby={id}>
      <div className={overviewStyles.intro}>
        <SectionTitle id={id} label="Overview">{title}</SectionTitle>
        <p>{description}</p>
      </div>
      <div className={overviewStyles.photo}>
        <Image src={artwork} alt={artworkAlt} fill unoptimized sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
      <ul className={overviewStyles.benefits} role="list">
        {benefits.map(([icon, heading, text]) => (
          <li key={heading}>
            <Icon name={icon} />
            <div><h3>{heading}</h3><p>{text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceProcess({ id, title, description, steps }: {
  id: string;
  title: string;
  description?: string;
  steps: readonly (readonly [string, string])[];
}) {
  return (
    <section className={processStyles.section} aria-labelledby={id}>
      <div className={processStyles.inner}>
        <div>
          <SectionTitle id={id} label="Our Process">{title}</SectionTitle>
          {description && <p>{description}</p>}
        </div>
        <ProcessSteps steps={steps} />
      </div>
    </section>
  );
}

export function ServiceReasons({ id, title, description, reasons, artwork, artworkAlt, children }: {
  id: string;
  title: string;
  description?: string;
  reasons: readonly string[];
  artwork?: string;
  artworkAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className={reasonStyles.section} aria-labelledby={id}>
      <div className={reasonStyles.copy}>
        <SectionTitle id={id} label="Why Choose Us">{title}</SectionTitle>
        {description && <p>{description}</p>}
        <ul className={reasonStyles.list} role="list">
          {reasons.map(reason => <li key={reason}><span aria-hidden="true">✓</span>{reason}</li>)}
        </ul>
        {children && <div className={reasonStyles.action}>{children}</div>}
      </div>
      {artwork && (
        <div className={reasonStyles.photo}>
          <Image src={artwork} alt={artworkAlt ?? ""} fill unoptimized />
        </div>
      )}
    </section>
  );
}

export function ServiceBanner({ id, title, label, description, children }: DetailCopy & {
  label: string;
  children: ReactNode;
}) {
  return (
    <section className={`${styles.container} ${styles.panel} ${styles.banner}`} aria-labelledby={id}>
      <div><SectionTitle id={id} label={label}>{title}</SectionTitle></div>
      <p>{description}</p>
      {children}
    </section>
  );
}
