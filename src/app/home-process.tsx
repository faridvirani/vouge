"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { scheduleHomeScrollFrame, setScrollProgress, subscribeHomeScrollFrame } from "./home-scroll-frame";
import styles from "./home-process.module.css";

const scrollDistance = 900;
const motionQuery = "(min-width: 992px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)";
const steps = [
  {
    title: "Strategy & Analysis",
    description: "We learn about your business, goals, audience, and market to agree on a direction for the project.",
    href: "/services/digital-marketing",
  },
  {
    title: "Design & Development",
    description: "We turn the agreed direction into a digital experience, from design through development.",
    href: "/services/web-development",
  },
  {
    title: "Enhance & Evolve",
    description: "After launch, we review what works, refine the experience, and support its next stage.",
    href: "/services/seo",
  },
];

function easeOut(progress: number) {
  const bounded = Math.min(1, Math.max(0, progress));
  return 1 - (1 - bounded) ** 2;
}

export default function HomeProcess() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;

    const media = window.matchMedia(motionQuery);

    function update() {
      if (!element || !media.matches) return;

      const scroll = -element.getBoundingClientRect().top;
      const phaseLength = scrollDistance / 2;
      const firstPhase = easeOut(scroll / phaseLength);
      const secondPhase = easeOut((scroll - phaseLength) / phaseLength);
      return () => {
        setScrollProgress(element, "--step-two", firstPhase);
        setScrollProgress(element, "--step-three", secondPhase);
      };
    }

    element.dataset.enhanced = "";
    element.style.setProperty("--process-scroll-distance", `${scrollDistance}px`);
    const unsubscribe = subscribeHomeScrollFrame(update);
    media.addEventListener("change", scheduleHomeScrollFrame);

    return () => {
      unsubscribe();
      delete element.dataset.enhanced;
      media.removeEventListener("change", scheduleHomeScrollFrame);
    };
  }, []);

  function showFocusedStep(link: HTMLAnchorElement, index: number) {
    const element = section.current;
    if (!element || !link.matches(":focus-visible") || !window.matchMedia(motionQuery).matches) return;

    // Bring the focused card to the front, including when tabbing in reverse.
    const start = window.scrollY + element.getBoundingClientRect().top;
    const phase = index / (steps.length - 1);
    element.style.setProperty("--step-two", String(Math.min(1, index)));
    element.style.setProperty("--step-three", String(Math.max(0, index - 1)));
    window.scrollTo({ top: start + scrollDistance * phase, behavior: "instant" });
  }

  return (
    <section ref={section} id="working-process" aria-labelledby="working-process-title" className={styles.section}>
      <div className={styles.stage}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.label}>[Process]</p>
            <h2 id="working-process-title">Our Working<br /> process</h2>
            <p className={styles.summary}>We start by listening to your goals and challenges, then get to know your audience through research and conversation.</p>
          </div>

          <ol className={styles.cards} role="list">
            {steps.map(({ title, description, href }, index) => (
              <li className={styles.card} key={title}>
                <div className={styles.cardHeader}>
                  <span className={styles.number}>
                    Step 0{index + 1}
                    <span className={styles.sparkle} aria-hidden="true" />
                  </span>
                  <Link
                    href={href}
                    prefetch={false}
                    className={styles.explore}
                    data-arrow-button
                    aria-label={`Explore ${title}`}
                    onFocus={(event) => showFocusedStep(event.currentTarget, index)}
                  >
                    Explore
                    <span className={styles.endCap} data-arrow-tile aria-hidden="true" />
                  </Link>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <span className={styles.steps} aria-hidden="true">Steps</span>
    </section>
  );
}
