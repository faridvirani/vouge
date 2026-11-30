import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import ServicesReveal from "./services-reveal";
import styles from "./home-services.module.css";
import webIcon from "./s1-logo-1.webp";
import marketingIcon from "./s1-logo-2.webp";
import seoIcon from "./s1-logo-3.webp";
import brandingIcon from "./s1-logo-4.webp";
import { services } from "../site";

type ServiceCard = {
  id?: string;
  title: string;
  href: string;
  tags: readonly string[];
  icon?: StaticImageData;
  photo?: StaticImageData;
};

const capabilities = {
  "web-design": ["Responsive Design", "Interaction Design", "Frontend Development", "CMS Integration"],
  "web-development": ["Frontend Development", "CMS Integration"],
  seo: ["Site Structure", "On-page Optimization"],
  "digital-marketing": ["Market Research", "Brand Promotion"],
  branding: ["Brand Strategy", "Visual Identity"],
} satisfies Record<(typeof services)[number]["id"], string[]>;

const serviceIcons = {
  "web-design": webIcon,
  "web-development": webIcon,
  seo: seoIcon,
  "digital-marketing": marketingIcon,
  branding: brandingIcon,
} satisfies Record<(typeof services)[number]["id"], StaticImageData>;

const vougeServices: ServiceCard[] = services.filter(({ id }) => id !== "web-development").map(({ id, label }) => ({
  id,
  title: id === "web-design" ? "Web Design & Development" : label,
  href: `/services/${id}`,
  tags: capabilities[id],
  icon: serviceIcons[id],
}));

export default function ServicesListing({ preview, intro: pageIntro, actionLabel, actionHref, showServiceIcons = true }: {
  preview?: { intro: StaticImageData; cards: ServiceCard[] };
  intro?: StaticImageData;
  actionLabel?: string;
  actionHref?: string;
  showServiceIcons?: boolean;
}) {
  const cards = preview?.cards ?? vougeServices;
  const introImage = preview?.intro ?? pageIntro;
  const callToAction = preview ? { label: "More Services", href: "/services" }
    : actionLabel && actionHref ? { label: actionLabel, href: actionHref } : undefined;
  return (
    <section className={styles.section} data-standalone-services={preview ? undefined : ""} id="home-services" aria-labelledby="home-services-title">
      <div className={styles.container}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}><span aria-hidden="true">{"{"}<i />{"}"}</span> Services</p>
            <h2 id="home-services-title" data-services-reveal>Driving Growth Through Digital Excellence</h2>
          </div>
          {introImage && <Image className={styles.introPhoto} src={introImage} alt="" width={74} height={70} data-services-reveal />}
          <div className={styles.summary} data-services-reveal>
            <p>Vouge Web Design helps businesses grow and connect through web design, development, SEO, digital marketing, and branding.</p>
            {callToAction && <Link href={callToAction.href} className={styles.cta} data-arrow-button>
              {callToAction.label}
              <span data-arrow-tile aria-hidden="true">
                <svg viewBox="0 0 40 32" width="30" height="24" fill="currentColor">
                  <path d="M3 16h.1m5 0h.1m5 0h.1m5 0h.1m5 0h.1m5 0h.1m5 0h.1m-5-5h.1m-5-5h.1m5 15h.1m-5 5h.1" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </Link>}
          </div>
        </div>

        <ul className={styles.rows} role="list">
          {cards.map(({ id, title, href, tags, icon, photo }, index) => (
            <li className={styles.row} id={id} tabIndex={id ? -1 : undefined} data-services-reveal key={title}>
              <ul className={styles.tags} role="list" aria-label={`${title} capabilities`}>
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className={styles.ornament} aria-hidden="true">
                <span className={styles.sparkle} />
                <span className={styles.icon}>{icon && showServiceIcons ? <Image src={icon} alt="" width={50} height={50} /> : <span className={styles.sparkle} />}</span>
                <span className={styles.sparkle} />
              </div>
              <Link className={styles.card} href={href} aria-label={title}>
                {photo && <Image className={styles.panel} src={photo} alt="" fill sizes="(max-width: 991px) 90vw, 60vw" />}
                <span className={styles.titleWindow}>
                  <span className={styles.title}>{title}</span>
                  <span className={styles.activeTitle} aria-hidden="true">
                    <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
                      <path d="M4 36 35 5M5 5h30v30" stroke="currentColor" strokeWidth="5" />
                    </svg>
                    {title}
                  </span>
                </span>
                <span className={styles.number} aria-hidden="true">{`{0${index + 1}}`}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ServicesReveal />
    </section>
  );
}
