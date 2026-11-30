"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./home-features.module.css";

export default function HomeFeaturesMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = Array.from(sectionRef.current?.querySelectorAll<HTMLElement>("[data-features-reveal]") ?? []);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let observer: IntersectionObserver | undefined;

    function configure() {
      observer?.disconnect();
      observer = undefined;

      if (!motion.matches || !("IntersectionObserver" in window)) {
        targets.forEach((target) => { delete target.dataset.featuresReveal; });
        return;
      }

      const trigger = window.innerHeight * .8;
      observer = new IntersectionObserver((entries, currentObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.featuresReveal = "entered";
          currentObserver.unobserve(entry.target);
        }
      }, { rootMargin: `0px 0px -${window.innerHeight - trigger}px 0px` });

      for (const target of targets) {
        if (target.dataset.featuresReveal === "entered") continue;
        if (target.getBoundingClientRect().top <= trigger) {
          delete target.dataset.featuresReveal;
          continue;
        }

        target.dataset.featuresReveal = "pending";
        observer.observe(target);
      }
    }

    configure();
    motion.addEventListener("change", configure);
    window.addEventListener("resize", configure);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", configure);
      window.removeEventListener("resize", configure);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="home-features-title">
      {children}
    </section>
  );
}
