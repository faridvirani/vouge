"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./branding.module.css";

export default function DeliverablesSlider({ children }: { children: ReactNode }) {
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      const list = track.current;
      const root = slider.current;
      if (!list || !root || document.hidden || root.matches(":hover, :focus-within")) return;
      const bounds = list.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

      if (list.scrollLeft >= list.scrollWidth - list.clientWidth - 1) {
        list.scrollTo({ left: 0, behavior: "instant" });
      } else {
        move(1);
      }
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  function move(direction: number) {
    const list = track.current;
    const firstSlide = list?.firstElementChild;
    if (!list || !firstSlide) return;

    const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
    const step = firstSlide.getBoundingClientRect().width + gap;
    const next = (Math.round(list.scrollLeft / step) + direction) * step;
    list.scrollTo({
      left: next,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <div ref={slider}>
      <ul ref={track} id={id} className={styles.deliverables} role="list" tabIndex={0} aria-label="Brand deliverables slider">
        {children}
      </ul>
      <div className={styles.deliverableControls}>
        {!reducedMotion && (
          <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
            <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          </button>
        )}
        <button type="button" aria-label="Previous brand deliverable" aria-controls={id} onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Next brand deliverable" aria-controls={id} onClick={() => move(1)}>→</button>
      </div>
    </div>
  );
}
