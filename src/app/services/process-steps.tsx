"use client";

import { useRef, useState } from "react";
import styles from "./service-process.module.css";

export default function ProcessSteps({ steps }: {
  steps: readonly (readonly [string, string])[];
}) {
  const [active, setActive] = useState(0);
  const selected = useRef(0);
  const connectors = useRef<(HTMLSpanElement | null)[]>([]);
  const waves = useRef<Animation[]>([]);

  function select(next: number) {
    const previous = selected.current;
    if (next === previous) return;
    selected.current = next;
    setActive(next);
    waves.current.forEach((wave) => wave.cancel());
    waves.current = [];

    if (!window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)").matches) return;

    const forward = next > previous;
    const count = Math.abs(next - previous);
    for (let offset = 0; offset < count; offset++) {
      const index = forward ? previous + offset : previous - offset - 1;
      const connector = connectors.current[index];
      if (!connector?.animate) continue;
      waves.current.push(connector.animate(
        [
          { clipPath: forward ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)", opacity: 0 },
          { clipPath: forward ? "inset(0 72% 0 0)" : "inset(0 0 0 72%)", opacity: 1, offset: .2 },
          { clipPath: forward ? "inset(0 0 0 72%)" : "inset(0 72% 0 0)", opacity: 1, offset: .8 },
          { clipPath: forward ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", opacity: 0 },
        ],
        { duration: 380, delay: offset * 245, easing: "linear" },
      ));
    }
  }

  return (
    <ol className={styles.steps} role="list">
      {steps.map(([heading, text], index) => (
        <li key={heading}>
          <button
            type="button"
            className={styles.number}
            aria-label={`Step ${index + 1}: ${heading}`}
            aria-pressed={active === index}
            onPointerEnter={(event) => { if (event.pointerType === "mouse") select(index); }}
            onClick={() => select(index)}
          >
            {String(index + 1).padStart(2, "0")}
          </button>
          {index < steps.length - 1 && (
            <span className={styles.wave} aria-hidden="true" ref={(element) => { connectors.current[index] = element; }} />
          )}
          <h3>{heading}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
