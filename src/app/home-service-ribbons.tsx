import type { CSSProperties } from "react";
import styles from "./home-visuals.module.css";
import { services } from "./site";

const copies = 8;

export default function HomeServiceRibbons() {
  return (
    <div className={styles.ribbons}>
      <p className="sr-only">{services.map(({ label }) => label).join(", ")}</p>
      {[styles.black, styles.orange].map((color) => (
        <div key={color} className={`${styles.ribbon} ${color}`} aria-hidden="true">
          <div className={styles.track} data-home-loop style={{ "--copies": copies } as CSSProperties}>
            {Array.from({ length: copies }, (_, copy) => (
              <div key={copy} className={styles.run}>
                {services.map(({ id, label }) => <span key={id}>{label}<span>✦</span></span>)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
