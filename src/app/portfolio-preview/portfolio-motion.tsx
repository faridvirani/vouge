"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { scheduleHomeScrollFrame, setScrollProgress, subscribeHomeScrollFrame } from "../home-scroll-frame";
import styles from "./home-portfolio.module.css";

export default function PortfolioMotion({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 992px)");

    function update() {
      if (!element || reducedMotion.matches) return;

      const { top, height } = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const wide = desktop.matches;
      const maxTravel = wide ? Math.max(0, height - viewport * 0.36) : height * 0.24;
      // On desktop the lettering stays near the top of the viewport while the cards pass it.
      const travel = Math.min(maxTravel, Math.max(0, viewport * (wide ? 0.26 : 0.2) - top) * (wide ? 1 : 0.48));
      const progress = Math.min(1, travel / Math.max(1, maxTravel * 0.83));
      const scale = wide ? 1 - Math.sin(progress * Math.PI / 2) * 0.5 : 1;
      return () => {
        setScrollProgress(element, "--portfolio-travel", travel, "px");
        setScrollProgress(element, "--portfolio-scale", scale);
      };
    }

    const unsubscribe = subscribeHomeScrollFrame(update);
    reducedMotion.addEventListener("change", scheduleHomeScrollFrame);

    return () => {
      unsubscribe();
      reducedMotion.removeEventListener("change", scheduleHomeScrollFrame);
    };
  }, []);

  return <div ref={stage} className={styles.stage}>{children}</div>;
}
