import ArrowIcon from "../arrow-icon";
import Image from "next/image";
import Link from "next/link";
import PortfolioMotion from "./portfolio-motion";
import styles from "./home-portfolio.module.css";
import nimo from "./project-1.webp";
import deloite from "./project-2.webp";
import logo from "./project-3.webp";
import topaap from "./project-4.webp";

const projects = [
  {
    title: "Nimo WordPress Theme",
    description: "A responsive website theme for a digital agency.",
    image: nimo,
    alt: "A dark agency website displayed on a laptop",
    categories: ["Web Design", "UI/UX Design"],
  },
  {
    title: "Deloite WordPress Theme",
    description: "A responsive website theme for a consulting agency.",
    image: deloite,
    alt: "A green-accented consulting website displayed on a desktop monitor",
    categories: ["Web Design", "UI/UX Design"],
  },
  {
    title: "Company Logo",
    description: "Logo and branding design.",
    image: logo,
    alt: "A geometric blue and green logo mounted on a dark wall",
    categories: ["Web Design", "UI/UX Design"],
  },
  {
    title: "Topaap iOS Game App",
    description: "iOS app development.",
    image: topaap,
    alt: "An iOS game app mockup displayed at an angle on a phone",
    categories: ["Web Design", "UI/UX Design"],
  },
];

export default function HomePortfolio() {
  return (
    <section id="home-portfolio" className={styles.section} aria-labelledby="portfolio-title">
      <div className={styles.gallery}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">{"{"}<i />{"}"}</span> Portfolio
          </p>
          <h2 id="portfolio-title">Crafting Success Through<br className={styles.titleBreak} /> Design &amp; Strategy</h2>
        </header>

        <PortfolioMotion>
          <div className={styles.lettering} data-portfolio-lettering aria-hidden="true">Some of Works</div>
          <div className={styles.cards}>
            {projects.map(({ title, description, image, alt, categories }) => (
              <article className={styles.card} key={title}>
                <div className={styles.artwork}>
                  <Image src={image} alt={alt} fill unoptimized />
                  <ul className={styles.chips} aria-label="Categories">
                    {categories.map((category) => <li key={category}>{category}</li>)}
                  </ul>
                </div>
                <div className={styles.details}>
                  <p className={styles.sampleLabel}>Sample project</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </PortfolioMotion>
      </div>

      <div className={styles.summary}>
        <h3><span aria-hidden="true">{"{"}</span>Featured Projects<span aria-hidden="true">{"}"}</span></h3>
        <p>Explore examples of design and development.</p>
        <Link href="/services" className={styles.cta} data-arrow-button>
          More Services <span data-arrow-tile><ArrowIcon /></span>
        </Link>
      </div>
    </section>
  );
}
