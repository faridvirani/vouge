"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FaqItems } from "./faq-items";
import styles from "./home-awards-faq.module.css";

const recognition = ["Website Design", "Digital Experience", "Brand Identity"];

const categories = [
  {
    id: "ask",
    label: "Ask",
    items: [
      ["What services does Vouge offer?", "Vouge offers web design, web development, SEO, digital marketing, and branding."],
      ["How long does a website project take?", "The timeline depends on the scope, content readiness, and feedback. Share your target launch date when you get in touch."],
      ["Can Vouge help with an existing website?", "Share your current site and tell us what you want to improve. That gives us a starting point for discussing a redesign."],
      ["What should I prepare for a first call?", "Bring your goals, examples of sites you like, and any existing brand or website materials."],
      ["How do I get started?", "Use the Contact page to share a short description of your project, your goals, and your preferred timeline."],
    ],
  },
  {
    id: "career",
    label: "Job/Career",
    items: [
      ["How can I ask about working with Vouge?", "Get in touch through the Contact page with a short introduction and the kind of work you do."],
      ["What should I include with a portfolio?", "Send a few relevant samples and explain your role, decisions, and contribution to each project."],
      ["Can I propose a freelance collaboration?", "Share your specialty, availability, and examples of work related to the type of collaboration you have in mind."],
    ],
  },
  {
    id: "pricing",
    label: "Pricing/Plan",
    items: [
      ["How is a Vouge project priced?", "Pricing depends on the project scope, the features you need, and the work involved."],
      ["What should I include when requesting a quote?", "Tell us what you need, your preferred timeline, and whether you already have content and brand assets."],
      ["Can I discuss a project in phases?", "Share which features are essential for launch and which can come later so we can discuss the scope in stages."],
    ],
  },
] as const;

export default function HomeAwardsFaq({ questions, title = "Learn more about Vouge" }: {
  questions?: readonly (readonly [string, string])[];
  title?: string;
} = {}) {
  const faqCategories = questions ? [{ ...categories[0], items: questions }, ...categories.slice(1)] : categories;
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLButtonElement[]>([]);
  const [category, setCategory] = useState(0);
  const [openItem, setOpenItem] = useState<number | null>(0);

  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) return;
    const columns = section.current.querySelectorAll<HTMLElement>("[data-awards-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        (target as HTMLElement).dataset.awardsReveal = "entered";
        observer.unobserve(target);
      }
    });

    for (const column of columns) {
      if (column.getBoundingClientRect().top < window.innerHeight) continue;
      column.dataset.awardsReveal = "pending";
      observer.observe(column);
    }

    return () => observer.disconnect();
  }, []);

  function selectTab(index: number) {
    if (index === category) return;
    setCategory(index);
    setOpenItem(0);
  }

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>) {
    const last = faqCategories.length - 1;
    const destinations: Record<string, number | undefined> = {
      ArrowLeft: category === 0 ? last : category - 1,
      ArrowRight: category === last ? 0 : category + 1,
      Home: 0,
      End: last,
    };
    const next = destinations[event.key];

    if (next === undefined) return;
    event.preventDefault();
    selectTab(next);
    tabs.current[next]?.focus();
  }

  return (
    <section ref={section} className={styles.section} aria-label="Vouge awards and frequently asked questions">
      <div className={styles.layout}>
        <div data-awards-reveal>
          <header className={styles.heading}>
            <p className={styles.label}><span aria-hidden="true">{"{●}"}</span> Awards</p>
            <h2>Celebrating excellence<br />in digital design</h2>
          </header>
          <div className={styles.awards}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.laurel} aria-hidden="true" />
            <div className={`${styles.laurel} ${styles.laurelRight}`} aria-hidden="true" />
            <ul className={styles.cards} role="list">
              {recognition.map((name) => <li key={name}>{name} <span>Example</span></li>)}
            </ul>
            <p className={styles.note}>Illustrative examples of recognition.</p>
          </div>
        </div>
        <div data-awards-reveal>
          <header className={styles.heading}>
            <p className={styles.label}><span aria-hidden="true">{"{●}"}</span> FAQs</p>
            <h2 id="vouge-faq-title">{title}</h2>
          </header>
          <div className={styles.tabs} role="tablist" aria-labelledby="vouge-faq-title">
            {faqCategories.map(({ id, label }, index) => (
              <button
                key={id}
                ref={(button) => { if (button) tabs.current[index] = button; }}
                type="button"
                role="tab"
                id={`vouge-tab-${id}`}
                aria-controls={`vouge-panel-${id}`}
                aria-selected={category === index}
                tabIndex={category === index ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={navigateTabs}
              >
                {label}
              </button>
            ))}
          </div>
          {faqCategories.map(({ id, items }, index) => (
            <div
              key={id}
              className={styles.panel}
              role="tabpanel"
              id={`vouge-panel-${id}`}
              aria-labelledby={`vouge-tab-${id}`}
              hidden={category !== index}
            >
              <FaqItems items={items} idPrefix={`vouge-answer-${id}`} openItem={category === index ? openItem : null} onChange={setOpenItem} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
