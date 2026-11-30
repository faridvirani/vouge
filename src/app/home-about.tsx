import type { CSSProperties } from "react";
import HomeAboutMotion from "./home-about-motion";
import styles from "./home-about.module.css";
import { teamPortraits, portraitCrops } from "./team-preview";

const values = [
  {
    title: "Start with your goals",
    description: "We listen first. What your business needs and what your customers are looking for shape the work from the start.",
  },
  {
    title: "Make progress measurable",
    description: "We agree on what success looks like and use it to guide decisions as the work takes shape.",
  },
  {
    title: "Work together",
    description: "You know your business best. We share our thinking early and use your feedback to make the work stronger.",
  },
];

export default function HomeAbout({ standalone = false }: { standalone?: boolean }) {
  return (
    <HomeAboutMotion>
      <div
        className={`${styles.grid} ${standalone ? styles.standalone : ""} mx-auto grid w-[var(--hero-grid-width)] grid-cols-[minmax(0,1fr)] min-[768px]:grid-cols-[repeat(2,minmax(0,1fr))]`}
        data-team-stack
      >
        <div>
          <p className={styles.eyebrow}><span aria-hidden="true">{"{ • }"}</span> About us</p>
          <h2 id="home-about-title" className={styles.title} data-about-reveal>
            A clearer path to a better website.
          </h2>
          <hr className={styles.divider} />
          <p className={styles.copy} data-about-reveal>
            Vouge Web Design brings web design, web development, SEO, digital
            marketing and branding together. We help you build a website that
            reflects your business, makes it easier for customers to find you
            and gives them a clear next step.
          </p>
          {!standalone && process.env.NODE_ENV === "development" && (
            <div
              className={styles.proof}
              data-review-proof
              style={{ "--portrait-sheet": teamPortraits } as CSSProperties}
            >
              <div className={styles.proofArtwork} aria-hidden="true">
                {portraitCrops.map((crop) => (
                  <span key={crop} className={styles.avatar} style={{ backgroundPosition: crop }} />
                ))}
                {[false, true].map((mirrored) => (
                  <span key={String(mirrored)} className={styles.laurel} data-mirrored={mirrored}>
                    {Array.from({ length: 7 }, (_, leaf) => (
                      <i key={leaf} style={{ "--leaf": leaf } as CSSProperties} />
                    ))}
                  </span>
                ))}
              </div>
              <div>
                <p className={styles.rating}><span aria-hidden="true">★★★★★</span> 4.9 / 5</p>
                <p className={styles.caption}>Sample rating and portraits · review only</p>
              </div>
            </div>
          )}
        </div>
        <div>
          <h3 className={styles.columnTitle}>Our Values</h3>
          <ul className={styles.cards}>
            {values.map(({ title, description }) => (
              <li key={title} className={styles.card} data-about-reveal>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.team} data-about-team>
          <h3 className={styles.columnTitle}>Expert Team</h3>
          <p className={styles.caption}>Illustrative portraits</p>
          <div
            className={styles.stack}
            aria-hidden="true"
            style={{ "--portrait-sheet": teamPortraits } as CSSProperties}
          >
            {portraitCrops.map((crop, index) => (
              <div
                key={crop}
                className={styles.slot}
                data-member-source={standalone ? undefined : ""}
                style={{ "--layer": index, "--crop": crop } as CSSProperties}
              />
            ))}
          </div>
        </div>
      </div>
    </HomeAboutMotion>
  );
}
