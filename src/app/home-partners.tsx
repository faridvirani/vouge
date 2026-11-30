import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import HomePartnersMotion from "./home-partners-motion";
import styles from "./home-partners.module.css";

const title = "We believe in the power of collaboration";
const words = title.split(" ");
const collaboration = [
  "Set goals", "Agree on scope", "Share ideas",
  "Review designs", "Plan the launch", "Review results",
];

export default function HomePartners() {
  return (
    <HomePartnersMotion>
      <div className={styles.frame}>
        <header className={styles.intro}>
          <p className={styles.label}><span aria-hidden="true">{"{●}"}</span> Partners</p>
          <h2 id="home-partners-title" aria-label={title} data-partners-reveal="heading">
            {words.map((word, index) => {
              const start = words.slice(0, index).join(" ").length + Number(index > 0);
              return (
                <Fragment key={word}>
                  {index > 0 && " "}
                  <span className={styles.word} aria-hidden="true">
                    {Array.from(word, (letter, position) => (
                      <span
                        key={position}
                        className={styles.letter}
                        style={{ "--delay": `${Math.abs(start + position - (title.length - 1) / 2) * 50}ms` } as CSSProperties}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                </Fragment>
              );
            })}
          </h2>
          <p id="partners-process" className={styles.notice}>How we work with clients</p>
        </header>

        <div className={`${styles.layout} grid gap-[30px] min-[1200px]:grid-cols-[2.5fr_1fr] min-[1400px]:grid-cols-[2.67fr_1fr]`}>
          <ul aria-describedby="partners-process" role="list" className={`${styles.matrix} grid grid-cols-1 min-[576px]:grid-cols-2 min-[768px]:grid-cols-3`}>
            {collaboration.map((step, index) => (
              <li key={step} data-partners-reveal="cell" className={styles.cell}>
                <div className={styles.tile}>
                  <span className={styles.mark}>{step}</span>
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.art} data-partners-art>
            <div className={styles.badge} aria-hidden="true">
              <svg viewBox="0 0 180 180" className={styles.badgeRing}>
                <path id="partners-badge-lettering" d="M90 90 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" fill="none" />
                <text textLength="442"><textPath href="#partners-badge-lettering">V O U G E   ·   W E B   D E S I G N   ·   </textPath></text>
              </svg>
              <span>✦</span>
            </div>
            <div className={styles.scene} data-partners-scene>
              <Image className={styles.cloudBack} data-partners-layer="back" src="/images/partners/p1-cloud-2.webp" alt="" width={305} height={223} unoptimized loading="eager" />
              <Image className={styles.rocket} data-partners-layer="rocket" src="/images/partners/p1-rocket.webp" alt="" width={191} height={354} unoptimized loading="eager" />
              <Image className={styles.cloudFront} data-partners-layer="front" src="/images/partners/p1-cloud.webp" alt="" width={421} height={307} unoptimized loading="eager" />
              <div className={styles.caption} data-partners-caption>
                <Image className={styles.arrow} data-partners-layer="arrow" src="/images/partners/p1-arrow.webp" alt="" width={57} height={72} unoptimized loading="eager" />
                <span>Boost Your</span>{" "}<span>Business</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomePartnersMotion>
  );
}
