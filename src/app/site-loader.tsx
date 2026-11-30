"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./site-loader.module.css";

export default function SiteLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let finished = false;
    let fallbackTimer: number | undefined;
    let exitTimer: number | undefined;

    function finish() {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallbackTimer);

      const delay = reduceMotion ? 0 : Math.max(0, 650 - (performance.now() - startedAt));
      exitTimer = window.setTimeout(() => setDone(true), delay);
    }

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      fallbackTimer = window.setTimeout(finish, 2500);
    }

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  return (
    <div className={styles.loader} data-done={done} aria-hidden={done}>
      <div className={styles.status} role="status" aria-label="Loading">
        <div className={styles.word} aria-hidden="true">
          <span>L</span>
          <Image className={styles.mark} src="/vouge-icon.png" alt="" width={36} height={36} unoptimized />
          <span>A</span>
          <span>D</span>
          <span>I</span>
          <span>N</span>
          <span>G</span>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
