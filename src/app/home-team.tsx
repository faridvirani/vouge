import { Fragment, type CSSProperties } from "react";
import HomeTeamMotion from "./home-team-motion";
import styles from "./home-team.module.css";
import { teamPortraits, portraitCrops } from "./team-preview";

const members = [
  { name: "Maya Chen", role: "Design Lead" },
  { name: "Elliot Reed", role: "Web Developer" },
  { name: "Nina Patel", role: "Search Strategist" },
  { name: "Sam Rivera", role: "Brand Designer" },
];

const isPreview = process.env.NODE_ENV === "development";
const disciplines = [
  { name: "Web design", role: "Layout and user experience" },
  { name: "Web development", role: "Responsive sites and implementation" },
  { name: "SEO and digital marketing", role: "Search visibility and campaigns" },
  { name: "Branding", role: "Visual identity and design" },
];

const title = "Expertise behind your project";

export default function HomeTeam() {
  return (
    <HomeTeamMotion>
      <div className="mx-auto w-full">
        <header className={`${styles.header} w-[var(--hero-grid-width)]`}>
          <p className={styles.label}><span aria-hidden="true">{"{ • }"}</span> Team Members</p>
          <h2 id="home-team-title" className={styles.title} aria-label={title}>
            {title.split(" ").map((word, index, words) => {
              const offset = words.slice(0, index).join(" ").length + Number(index > 0);

              return (
                <Fragment key={word}>
                  {index > 0 && " "}
                  <span className={styles.word} aria-hidden="true">
                    {Array.from(word, (letter, position) => (
                      <span
                        key={position}
                        className={styles.letter}
                        style={{ "--distance": Math.abs(offset + position - (title.length - 1) / 2) } as CSSProperties}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                </Fragment>
              );
            })}
          </h2>
          <p className={styles.note}>{isPreview ? "Review preview · Fictional profiles" : "Vouge disciplines · Illustrative portraits"}</p>
        </header>
        <ul
          className={`${styles.grid} grid grid-cols-1 min-[768px]:grid-cols-2 min-[1200px]:grid-cols-4`}
          role="list"
          style={{ "--portrait-sheet": teamPortraits } as CSSProperties}
          data-team-grid
        >
          {(isPreview ? members : disciplines).map(({ name, role }, index) => (
            <li key={name} className={styles.entry}>
              <article className={styles.card} tabIndex={0} data-team-card aria-labelledby={`home-team-card-${index}`}>
                <div
                  className={styles.portrait}
                  data-member-portrait
                  style={{ "--crop": portraitCrops[index] } as CSSProperties}
                />
                <div className={styles.details}>
                  <h3 id={`home-team-card-${index}`}>{name}</h3>
                  <p>{role}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </HomeTeamMotion>
  );
}
