import Image from "next/image";
import HomePressMotion from "./home-press-motion";
import styles from "./home-press.module.css";
import { logoPath, siteName } from "./site";

const stories = [
  {
    id: "press-brand-systems",
    category: "Brand Design",
    title: "Building a brand that feels consistent everywhere",
    summary: "A look at how a shared palette, type system and image style can bring everyday brand materials together.",
    body: "Start with the places your audience sees you most. Test the palette and type on a website, a social post and a printed piece, then document the combinations that feel consistent and stay readable.",
    image: "/press/brand.webp",
  },
  {
    id: "press-responsive-layouts",
    category: "Web Design",
    title: "Designing pages for the way people read",
    summary: "An exploration of how clear headings, flexible layouts and thoughtful spacing make a website easier to use.",
    body: "Sketch the page in reading order before adding columns. Test where a heading wraps and where the next action lands at different widths. Give readers enough space to scan and give touch targets room to breathe.",
    image: "/press/web.webp",
  },
];

function PressLink({ href, label, context }: { href: string; label: string; context?: string }) {
  return (
    <a className={styles.cta} data-arrow-button href={href} aria-label={context ? `${label} — ${context}` : undefined}>
      <span>{label}</span>
      <span className={styles.arrow} data-arrow-tile aria-hidden="true">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
          <path d="M3 12h18M14 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 3" />
        </svg>
      </span>
    </a>
  );
}

export default function HomePress() {
  return (
    <HomePressMotion>
      <div className={styles.container}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}><span aria-hidden="true">{"{●}"}</span> Press Release</p>
            <h2 id="press-title">A peek inside our design studio</h2>
          </div>
          <div className={styles.support}>
            <p>Explore studio stories from Vouge about the design decisions behind clearer websites and stronger brands.</p>
            <PressLink href="#press-story-index" label="More Blog" />
          </div>
        </header>

        <div className={styles.grid}>
          <article className={styles.feature} data-press-feature>
            <div className={styles.artwork}>
              <Image src="/press/feature.webp" alt="" fill sizes="(min-width: 1024px) 46vw, 96vw" />
            </div>
            <Image className={styles.logo} src={logoPath} alt={siteName} width={5850} height={1665} sizes="280px" />
            <h3>Experiments in <em>digital design</em></h3>
          </article>
          <div className={styles.stories}>
            {stories.map(({ id, category, title, summary, image }) => (
              <article className={styles.story} key={id}>
                <div className={styles.photo}>
                  <Image src={image} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 540px) 45vw, 96vw" />
                </div>
                <div className={styles.copy}>
                  <p className={styles.category}>{category}</p>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  <PressLink href={`#${id}`} label="Read More" context={title} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.reader}>
          <div id="press-story-index" className={styles.destination} tabIndex={-1}>
            <h3>Vouge Studio Stories</h3>
            <ul>
              {stories.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            </ul>
            <a href="#press-release">Back to Press Release</a>
          </div>
          {stories.map(({ id, title, body }) => (
            <article className={styles.destination} key={id} id={id} tabIndex={-1}>
              <p className={styles.eyebrow}>Studio Story</p>
              <h3>{title}</h3>
              <p>{body}</p>
              <a href="#press-story-index">Browse studio stories</a>
            </article>
          ))}
        </div>
      </div>
    </HomePressMotion>
  );
}
