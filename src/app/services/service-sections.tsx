import Image from "next/image";
import styles from "./technologies.module.css";

export function ServiceToolkit({ id, title = "Technologies", description, tools }: {
  id: string;
  title?: string;
  description: string;
  tools: readonly { name: string; logo: string }[];
}) {
  return (
    <section aria-labelledby={id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>The toolkit</p>
            <h2 id={id} className={styles.title}>{title}</h2>
          </div>
          <p className={styles.description}>{description}</p>
        </div>
        <ul role="list" className={styles.list}>
          {tools.map(({ name, logo }) => (
            <li key={name} className={styles.card}>
              <span className={styles.mark}><Image src={logo} alt="" width={38} height={38} /></span>
              <span className={styles.name}>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceConsultation({
  id, title = "Have a project in mind?", description, href,
}: { id: string; title?: string; description: string; href: string }) {
  return (
    <section aria-labelledby={id} className={styles.consultation}>
      <div className={styles.consultationInner}>
        <div>
          <h2 id={id} className={styles.consultationTitle}>{title}</h2>
          <p className={styles.consultationDescription}>{description}</p>
        </div>
        <a href={href} className={styles.consultationLink}>
          Request a consultation <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
