"use client";

import { useEffect, useRef } from "react";
import styles from "./home-hero.module.css";

const dotLifetime = 760;
const dotSpacing = 18;

type Point = { x: number; y: number };
type Dot = Point & { born: number; size: number; drift: number };

export default function HeroParticles() {
  const layer = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = layer.current;
    const panel = canvas?.parentElement;
    const portrait = panel?.querySelector<HTMLElement>(`.${styles.portrait}`);
    const context = canvas?.getContext("2d");
    if (!canvas || !panel || !portrait || !context) return;

    const surface = { canvas, context, panel, portrait };
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (any-pointer: fine)");
    let previous: Point | null = null;
    let dots: Dot[] = [];
    let frame = 0;
    function draw(time: number) {
      frame = 0;
      const { canvas, context } = surface;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      const pixelWidth = Math.round(width * scale);
      const pixelHeight = Math.round(height * scale);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      dots = dots.filter(dot => time - dot.born < dotLifetime);

      context.fillStyle = "#6b2e18";
      for (const dot of dots) {
        const progress = Math.max(0, time - dot.born) / dotLifetime;
        context.globalAlpha = .53 * (1 - progress) ** 1.6;
        context.beginPath();
        context.arc(dot.x + progress * dot.drift, dot.y - progress * 12, dot.size, 0, Math.PI * 2);
        context.fill();
      }
      if (dots.length) frame = requestAnimationFrame(draw);
    }

    function follow(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") {
        if (previous) reset();
        return;
      }

      const bounds = surface.canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const start = previous ?? { x, y };
      const distance = Math.hypot(x - start.x, y - start.y);
      const now = performance.now();
      if (!frame) frame = requestAnimationFrame(draw);

      if (!previous || distance >= dotSpacing) {
        const samples = Math.min(36, Math.max(1, Math.floor(distance / dotSpacing)));
        for (let i = 1; i <= samples; i++) {
          const progress = i / samples;
          for (let j = 0; j < 7; j++) {
            dots.push({
              x: start.x + (x - start.x) * progress + (Math.random() - .5) * 170,
              y: start.y + (y - start.y) * progress + (Math.random() - .5) * 150,
              size: .65 + Math.random() * .8,
              drift: (Math.random() - .5) * 32,
              born: now,
            });
          }
        }
        dots = dots.slice(-1000);
        previous = { x, y };
      }

      const image = surface.portrait.getBoundingClientRect();
      const inside = event.clientX >= image.left && event.clientX <= image.right &&
        event.clientY >= image.top && event.clientY <= image.bottom;
      surface.panel.style.setProperty("--portrait-pitch", `${(0.5 - y / bounds.height) * 8}deg`);
      surface.panel.style.setProperty("--portrait-yaw", `${(x / bounds.width - 0.5) * 10}deg`);
      surface.portrait.style.setProperty("--portrait-light", inside ? ".85" : "0");
      surface.portrait.style.setProperty("--portrait-light-x", `${event.clientX - image.left}px`);
      surface.portrait.style.setProperty("--portrait-light-y", `${event.clientY - image.top}px`);
    }

    function reset() {
      previous = null;
      dots = [];
      cancelAnimationFrame(frame);
      frame = 0;
      surface.context.clearRect(0, 0, surface.canvas.clientWidth, surface.canvas.clientHeight);
      surface.panel.style.removeProperty("--portrait-pitch");
      surface.panel.style.removeProperty("--portrait-yaw");
      surface.portrait.style.removeProperty("--portrait-light");
    }

    panel.addEventListener("pointermove", follow);
    panel.addEventListener("pointerleave", reset);
    panel.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      panel.removeEventListener("pointermove", follow);
      panel.removeEventListener("pointerleave", reset);
      panel.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return <canvas ref={layer} className={styles.particles} aria-hidden="true" />;
}
