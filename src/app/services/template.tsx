"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./service-motion.module.css";

export default function ServicesTemplate({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    if (!page || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        if (motion.matches) target.setAttribute("data-service-entered", "");
        observer.unobserve(target);
      }
    }, { threshold: 0.08 });

    const targets = page.querySelectorAll("h1, h2, h3, p");

    if (motion.matches) {
      for (const target of targets) observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) target.removeAttribute("data-service-entered");
    };
  }, []);

  return <div ref={root} className={styles.scope}>{children}</div>;
}
