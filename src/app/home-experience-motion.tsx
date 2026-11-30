"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { scheduleHomeScrollFrame, setScrollProgress, subscribeHomeScrollFrame } from "./home-scroll-frame";
import styles from "./home-experience.module.css";

export default function HomeExperienceMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    function update() {
      if (!section) return;
      const viewport = window.innerHeight;
      const top = section.getBoundingClientRect().top;
      const progress = (viewport * 0.29 - top) / Math.min(viewport * 0.46, 420);
      const bounded = Math.min(1, Math.max(0, progress));
      return () => setScrollProgress(section, "--experience-progress", bounded);
    }

    function read() {
      if (motion.matches) return update();
      return () => section?.style.removeProperty("--experience-progress");
    }

    const unsubscribe = subscribeHomeScrollFrame(read);
    motion.addEventListener("change", scheduleHomeScrollFrame);
    return () => {
      unsubscribe();
      motion.removeEventListener("change", scheduleHomeScrollFrame);
    };
  }, []);

  return (
    <section ref={ref} id="home-experience" className={styles.section} aria-labelledby="experience-title">
      {children}
    </section>
  );
}
