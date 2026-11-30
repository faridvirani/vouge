"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./home-press.module.css";

export default function HomePressMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.reveal = "visible";
      observer.disconnect();
    }, { threshold: 0.08 });

    element.dataset.reveal = "pending";
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function moveArtwork(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const feature = event.currentTarget.querySelector<HTMLElement>("[data-press-feature]");
    if (!feature || !feature.contains(event.target as Node)) return;

    const bounds = feature.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    feature.style.setProperty("--art-x", `${x * 22}px`);
    feature.style.setProperty("--art-y", `${y * 22}px`);
  }

  function resetArtwork(event: PointerEvent<HTMLElement>) {
    const feature = event.currentTarget.querySelector<HTMLElement>("[data-press-feature]");
    if (!feature || (event.relatedTarget instanceof Node && feature.contains(event.relatedTarget))) return;
    feature.style.removeProperty("--art-x");
    feature.style.removeProperty("--art-y");
  }

  return (
    <section
      ref={section}
      id="press-release"
      aria-labelledby="press-title"
      className={styles.section}
      onPointerMove={moveArtwork}
      onPointerOut={resetArtwork}
    >
      {children}
    </section>
  );
}
