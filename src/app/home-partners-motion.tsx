"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { scheduleHomeScrollFrame, setScrollProgress, subscribeHomeScrollFrame } from "./home-scroll-frame";
import styles from "./home-partners.module.css";

export default function HomePartnersMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const art = section?.querySelector<HTMLElement>("[data-partners-art]");
    const scene = art?.querySelector<HTMLElement>("[data-partners-scene]");
    if (!section || !art || !scene) return;

    const targets = section.querySelectorAll<HTMLElement>("[data-partners-reveal]");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let headingObserver: IntersectionObserver | undefined;
    let cellObserver: IntersectionObserver | undefined;

    function configureReveals() {
      headingObserver?.disconnect();
      cellObserver?.disconnect();

      if (!motion.matches || !("IntersectionObserver" in window)) {
        targets.forEach((target) => { delete target.dataset.partnersState; });
        return;
      }

      const headingTrigger = Math.round(window.innerHeight * .8);
      const reveal: IntersectionObserverCallback = (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.partnersState = "entered";
          observer.unobserve(entry.target);
        }
      };

      headingObserver = new IntersectionObserver(reveal, {
        rootMargin: `0px 0px -${window.innerHeight - headingTrigger}px 0px`,
      });
      cellObserver = new IntersectionObserver(reveal);

      for (const target of targets) {
        if (target.dataset.partnersState === "entered") continue;
        const heading = target.dataset.partnersReveal === "heading";
        const trigger = heading ? headingTrigger : window.innerHeight;
        if (target.getBoundingClientRect().top <= trigger) {
          delete target.dataset.partnersState;
          continue;
        }
        target.dataset.partnersState = "pending";
        (heading ? headingObserver : cellObserver).observe(target);
      }
    }

    function updateArt() {
      if (!art || !scene) return;
      if (!motion.matches) return () => {
        art.style.removeProperty("--cloud-travel");
        art.style.removeProperty("--rocket-travel");
      };
      const progress = Math.max(0, .9 - scene.getBoundingClientRect().top / innerHeight);
      const cloudTravel = Math.max(0, 1 - progress / .91) ** 2;
      const rocketTravel = Math.max(0, 1 - Math.max(0, progress - .09) / .91) ** 2;
      return () => {
        setScrollProgress(art, "--cloud-travel", cloudTravel);
        setScrollProgress(art, "--rocket-travel", rocketTravel);
      };
    }

    configureReveals();
    const unsubscribe = subscribeHomeScrollFrame(updateArt);
    motion.addEventListener("change", configureReveals);
    motion.addEventListener("change", scheduleHomeScrollFrame);
    window.addEventListener("resize", configureReveals);
    return () => {
      headingObserver?.disconnect();
      cellObserver?.disconnect();
      unsubscribe();
      motion.removeEventListener("change", configureReveals);
      motion.removeEventListener("change", scheduleHomeScrollFrame);
      window.removeEventListener("resize", configureReveals);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="home-partners-title">
      {children}
    </section>
  );
}
