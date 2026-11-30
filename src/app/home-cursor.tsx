"use client";

import { useEffect, useRef } from "react";
import styles from "./home-visuals.module.css";

export default function HomeCursor() {
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current!;
    const motion = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let lastTime = 0;

    function hide() {
      dot.hidden = true;
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function draw(time: number) {
      const elapsed = lastTime ? time - lastTime : 16;
      lastTime = time;
      const blend = 1 - Math.exp(-elapsed / 65);
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;

      if (Math.hypot(targetX - x, targetY - y) < .25) {
        x = targetX;
        y = targetY;
        frame = 0;
        lastTime = 0;
      } else {
        frame = requestAnimationFrame(draw);
      }
      dot.style.translate = `${x}px ${y}px`;
    }

    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse" || document.querySelector(":focus-visible")) {
        hide();
        return;
      }
      targetX = event.clientX - 5;
      targetY = event.clientY - 5;
      if (dot.hidden) {
        x = targetX;
        y = targetY;
        dot.style.translate = `${x}px ${y}px`;
        dot.hidden = false;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("pointerdown", hide);
    document.addEventListener("pointercancel", hide);
    document.addEventListener("keydown", hide);
    window.addEventListener("blur", hide);
    motion.addEventListener("change", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerdown", hide);
      document.removeEventListener("pointercancel", hide);
      document.removeEventListener("keydown", hide);
      window.removeEventListener("blur", hide);
      motion.removeEventListener("change", hide);
    };
  }, []);

  return <span ref={dotRef} className={styles.cursor} data-home-cursor hidden aria-hidden="true" />;
}
