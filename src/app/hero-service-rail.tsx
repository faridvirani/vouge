import styles from "./home-hero.module.css";
import { services } from "./site";

export default function HeroServiceRail() {
  return (
    <div className={styles.services}>
      <ul aria-label="Vouge services" data-home-loop>
        {services.map(({ id, label }) => <li key={id}>{label}</li>)}
      </ul>
      <ul aria-hidden="true" data-home-loop>
        {services.map(({ id, label }) => <li key={id}>{label}</li>)}
      </ul>
    </div>
  );
}
