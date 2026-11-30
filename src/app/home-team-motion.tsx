"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { scheduleHomeScrollFrame, setScrollProgress, subscribeHomeScrollFrame } from "./home-scroll-frame";
import styles from "./home-team.module.css";

export default function HomeTeamMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = section?.querySelector<HTMLElement>("[data-team-grid]");
    const heading = section?.querySelector<HTMLElement>("#home-team-title");
    if (!section || !grid || !heading) return;

    const title = heading;
    const portraits = grid;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const wide = window.matchMedia("(min-width: 1600px)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      title.dataset.teamReveal = "entered";
      observer.disconnect();
    }, { rootMargin: `0px 0px -${innerHeight * .2}px 0px` });

    const slots = [...(section.previousElementSibling?.querySelectorAll<HTMLElement>("[data-member-source]") ?? [])];
    const cards = [...portraits.querySelectorAll<HTMLElement>("[data-team-card]")];
    const canHandOff = slots.length > 0 && slots.length === cards.length;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const resizeObserver = canHandOff ? new ResizeObserver(queueScrub) : undefined;
    if (resizeObserver) {
      resizeObserver.observe(portraits);
      slots.forEach((slot) => resizeObserver.observe(slot));
    }

    let activeCard: HTMLElement | null = null;

    function updatePortraits() {
      if (!canHandOff || !wide.matches || !motion.matches) return;
      const progress = clamp((innerHeight - portraits.getBoundingClientRect().top) / (innerHeight * .7));

      // The card boxes stay in the grid so every frame has stable destination coordinates.
      const positions = cards.map((card, index) => {
        const step = clamp((progress - index * .072) / .76);
        if (step === 1 || card.contains(document.activeElement)) return null;

        const remaining = 1 - step ** 3 * (step * (step * 6 - 15) + 10);
        const source = slots[index].getBoundingClientRect();
        const destination = card.getBoundingClientRect();
        return {
          details: clamp((step - .82) / .18),
          x: (source.left - destination.left - card.clientLeft) * remaining,
          y: (source.top - destination.top - card.clientTop) * remaining,
          width: card.clientWidth + (source.width - card.clientWidth) * remaining,
          height: card.clientHeight + (source.height - card.clientHeight) * remaining,
        };
      });

      return () => cards.forEach((card, index) => {
        const position = positions[index];
        if (card.hasAttribute("data-member-moving") !== (position !== null)) {
          card.toggleAttribute("data-member-moving", position !== null);
        }
        if (!position) return;

        setScrollProgress(card, "--travel-details", position.details);
        setScrollProgress(card, "--travel-x", position.x, "px");
        setScrollProgress(card, "--travel-y", position.y, "px");
        setScrollProgress(card, "--travel-width", position.width, "px");
        setScrollProgress(card, "--travel-height", position.height, "px");
        setScrollProgress(card, "--travel-layer", cards.length - index);
      });
    }

    function queueScrub() {
      if (canHandOff && wide.matches && motion.matches) scheduleHomeScrollFrame();
    }

    function configureMotion() {
      observer.disconnect();
      cards.forEach((card) => card.removeAttribute("data-member-moving"));

      if (!motion.matches) {
        delete title.dataset.teamReveal;
      } else if (title.dataset.teamReveal !== "entered" && title.getBoundingClientRect().top >= innerHeight * .8) {
        title.dataset.teamReveal = "pending";
        observer.observe(title);
      } else if (title.dataset.teamReveal === "pending") {
        delete title.dataset.teamReveal;
      }

      queueScrub();
    }

    function updateTouchCard(event: PointerEvent) {
      const card = (event.target as Element).closest<HTMLElement>("[data-team-card]");
      const touch = event.pointerType === "touch";
      portraits.toggleAttribute("data-team-touch", touch);
      const next = touch && card && portraits.contains(card) && card !== activeCard ? card : null;
      activeCard?.removeAttribute("data-team-active");
      next?.setAttribute("data-team-active", "");
      activeCard = next;
    }

    configureMotion();
    motion.addEventListener("change", configureMotion);
    wide.addEventListener("change", configureMotion);
    const unsubscribe = subscribeHomeScrollFrame(updatePortraits);
    portraits.addEventListener("focusin", queueScrub);
    portraits.addEventListener("focusout", queueScrub);
    document.addEventListener("pointerup", updateTouchCard);
    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      motion.removeEventListener("change", configureMotion);
      wide.removeEventListener("change", configureMotion);
      unsubscribe();
      portraits.removeEventListener("focusin", queueScrub);
      portraits.removeEventListener("focusout", queueScrub);
      document.removeEventListener("pointerup", updateTouchCard);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="home-team-title">
      {children}
    </section>
  );
}
