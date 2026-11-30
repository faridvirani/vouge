import { Fragment, type CSSProperties } from "react";
import HomeFeaturesMotion from "./home-features-motion";
import styles from "./home-features.module.css";
import { services } from "./site";

const title = "Why should you choose Vouge Web Design?";
const isPreview = process.env.NODE_ENV === "development";
const proofCount = isPreview ? 125 : services.length;
const proofLabel = isPreview ? "Sample client profiles" : "Service disciplines";
const words = title.split(" ");

export default function HomeFeatures() {
  return (
    <HomeFeaturesMotion>
      <div className={styles.frame}>
        <header className={styles.intro}>
          <p className={styles.label}><span aria-hidden="true">{"{ ✦ }"}</span> Features</p>
          <h2 id="home-features-title" aria-label={title} data-features-reveal>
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
          <p>We blend design, strategy and technology to create websites that stand out.</p>
        </header>

        <div className={`${styles.mosaic} grid grid-cols-1 min-[768px]:grid-cols-2 min-[1200px]:grid-cols-[1.18fr_1fr_1.18fr]`}>
          <article className={`${styles.tile} ${styles.creativity} min-[768px]:col-start-1 min-[768px]:row-span-2 min-[768px]:row-start-1`}>
            <h3>Creativity in every project</h3>
            <p>Fresh ideas for every brief.</p>
            <div className={styles.studio} aria-hidden="true">
              <div className={styles.badgeAnchor} data-features-reveal>
                <span className={styles.badge}>✦</span>
              </div>
            </div>
          </article>

          <article className={`${styles.tile} ${styles.quality} min-[768px]:col-start-2 min-[768px]:row-start-1`}>
            <h3>Quality tailored to your project</h3>
            <div className={styles.qualityBody}>
              <div className={styles.qualityAnchor} data-features-reveal aria-hidden="true">
                <div className={styles.checklist} />
              </div>
              <p>Design and development shaped around your requirements.</p>
            </div>
          </article>

          <article className={`${styles.tile} ${styles.proof} min-[768px]:col-start-2 min-[768px]:row-start-2`} data-features-reveal>
            <h3><span className="sr-only">{proofCount} </span>{proofLabel}</h3>
            <div className={styles.counter} aria-hidden="true">
              <span>{Array.from({ length: 5 }, (_, index) => {
                const count = Math.ceil(proofCount * (index + 1) / 5);
                return <span key={count}>{String(count).padStart(2, "0")}{isPreview && "+"}</span>;
              })}</span>
            </div>
            <p>{isPreview ? "Illustrative count and portraits for review" : services.map(({ label }) => label).join(" · ")}</p>
            {isPreview && (
              <div className={styles.avatars} aria-hidden="true">
                {[0, 1, 2, 3].map((index) => (
                  <span key={index} style={{ "--delay": `${index * 100}ms`, "--portrait-position": `${index * 100 / 3}%` } as CSSProperties} />
                ))}
              </div>
            )}
          </article>

          <article className={`${styles.tile} ${styles.results} min-[768px]:col-span-2 min-[768px]:row-start-3 min-[1200px]:col-span-1 min-[1200px]:col-start-3 min-[1200px]:row-span-2 min-[1200px]:row-start-1`}>
            <h3>Results-oriented delivery</h3>
            <p>We focus on measurable outcomes and long-term success.</p>
            <div className={styles.product} aria-hidden="true" />
          </article>
        </div>
      </div>
    </HomeFeaturesMotion>
  );
}
