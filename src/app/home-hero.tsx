import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./arrow-icon";
import HeroParticles from "./hero-particles";
import HeroServiceRail from "./hero-service-rail";
import styles from "./home-hero.module.css";

export default function HomeHero() {
  return (
    <section className={`${styles.hero} relative isolate grid overflow-hidden`} aria-labelledby="hero-heading">
      <div className={styles.portrait}>
        <Image
          src="/vouge-hero-portrait.webp"
          alt=""
          fill
          preload
          unoptimized
        />
      </div>

      <div className={styles.grain} aria-hidden="true" />
      <HeroParticles />
      <div
        className={`${styles.grid} relative mx-auto grid grid-cols-[minmax(0,1fr)] min-[621px]:grid-cols-[var(--service-rail-width)_minmax(0,1fr)_minmax(0,min(62.5%,810px))]`}
        data-hero-grid
      >
        <div className={styles.year} aria-hidden="true"><span>© 2026 Vouge</span></div>
        <div className={`${styles.content} grid min-w-0 min-[621px]:col-start-3`}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Independent digital studio</p>
            <p className={styles.description}>
              <span>We craft smart digital business</span>{" "}
              <span>experiences that accelerate growth and boost conversions.</span>
            </p>
            <h1 id="hero-heading">
              <span>High-quality</span>
              <span>Work</span>
            </h1>
          </div>

          <div className={styles.contact} data-hero-card>
            <span className={styles.contactDot} aria-hidden="true" />
            <div>
              <p>Need team assistance?</p>
              <Link href="/contact" className={styles.contactLink}>Book a personalized call</Link>
            </div>
            <Link href="/contact" className={styles.action} data-arrow-button>
              Schedule a call <span className={styles.actionArrow} data-arrow-tile><ArrowIcon /></span>
            </Link>
            <p className={styles.contactNote}>or <Link href="/contact">send us a message</Link></p>
          </div>

          <div className={styles.assurance}>
            <span>Guaranteed</span>
            <svg viewBox="0 0 36 40" aria-hidden="true">
              <path d="M18 1 33 7v11c0 9-6.5 16.5-15 21C9.5 34.5 3 27 3 18V7z" fill="currentColor" />
              <path d="m11 19 5 5 9-10" fill="none" stroke="#fff0df" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <HeroServiceRail />
      </div>
    </section>
  );
}
