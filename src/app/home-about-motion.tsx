"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./home-about.module.css";

export default function HomeAboutMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let observer: IntersectionObserver | undefined;

    function configureMotion() {
      if (!section) return;
      observer?.disconnect();
      const targets = section.querySelectorAll<HTMLElement>("[data-about-reveal]");
      if (!motion.matches || !("IntersectionObserver" in window)) {
        targets.forEach((target) => delete target.dataset.revealState);
        return;
      }

      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.revealState = "entered";
          observer?.unobserve(target);
        }
      }, { rootMargin: "0px 0px -50px" });

      targets.forEach((target) => {
        if (target.dataset.revealState === "entered") return;
        if (target.getBoundingClientRect().top < innerHeight - 50) {
          delete target.dataset.revealState;
          return;
        }
        target.dataset.revealState = "pending";
        observer?.observe(target);
      });
    }

    configureMotion();
    motion.addEventListener("change", configureMotion);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", configureMotion);
    };
  }, []);

  return <section ref={sectionRef} className={styles.section} aria-labelledby="home-about-title">{children}</section>;
}
