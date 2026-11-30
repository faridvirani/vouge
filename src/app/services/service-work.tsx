import Image from "next/image";
import { SectionTitle } from "./service-detail";
import styles from "./service-work.module.css";

export const webProjectExamples = [
  { src: "/service-web/commerce.webp", title: "E-commerce Website" },
  { src: "/service-web/corporate.webp", title: "Corporate Website" },
  { src: "/service-web/saas.webp", title: "SaaS Web Application" },
];

export default function ServiceWork({ id, headingId, title, description, projects }: {
  id: string;
  headingId: string;
  title: string;
  description: string;
  projects: readonly { src: string; title: string; alt?: string }[];
}) {
  return (
    <section id={id} tabIndex={-1} className={styles.section} aria-labelledby={headingId}>
      <header className={styles.header}>
        <div><SectionTitle id={headingId} label="Our Work">{title}</SectionTitle></div>
        <p>{description}</p>
      </header>
      <ul className={styles.gallery} role="list">
        {projects.map((project) => (
          <li key={project.src}>
            <figure className={styles.project}>
              <div className={styles.image}>
                <Image src={project.src} alt={project.alt ?? ""} fill unoptimized />
              </div>
              <figcaption><h3>{project.title}</h3></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
