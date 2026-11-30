import type { ComponentProps, ReactNode } from "react";
import { Icon, SectionTitle } from "./service-detail";
import styles from "./service-offerings.module.css";

export default function ServiceOfferings<Mark extends string>({
  id, title, description, items, renderIcon,
}: {
  id: string;
  title: string;
  description?: string;
  items: readonly (readonly [Mark, string, string, string?])[];
  renderIcon: (mark: Mark) => ReactNode;
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <header className={styles.header}>
        <div><SectionTitle id={id} label="What We Offer">{title}</SectionTitle></div>
        {description && <p>{description}</p>}
      </header>
      <ul className={styles.grid} role="list">
        {items.map(([mark, name, text, href]) => {
          const content = <>{renderIcon(mark)}<h3>{name}</h3><p>{text}</p></>;
          return (
            <li key={name}>
              {href ? (
                <a className={styles.card} href={href}>
                  {content}<span className={styles.arrow} aria-hidden="true">↗</span>
                </a>
              ) : <div className={styles.card}>{content}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function OfferingIcon(mark: ComponentProps<typeof Icon>["name"]) {
  return <Icon name={mark} />;
}
