"use client";

import { useEffect } from "react";

export default function ServicesReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll("#home-services [data-services-reveal]");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-services-reveal", "visible");
        observer.unobserve(target);
      }
    }, { threshold: 0.08 });

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.setAttribute("data-services-reveal", "pending");
      observer.observe(target);
    }
    return () => {
      observer.disconnect();
      for (const target of targets) target.setAttribute("data-services-reveal", "");
    };
  }, []);

  return null;
}
