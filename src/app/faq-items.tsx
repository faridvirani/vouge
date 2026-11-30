"use client";

import { useState } from "react";
import styles from "./home-awards-faq.module.css";

type Questions = readonly (readonly [question: string, answer: string])[];

export function FaqItems({ items, idPrefix, openItem, onChange, compact = false }: {
  items: Questions;
  idPrefix: string;
  openItem: number | null;
  onChange: (index: number | null) => void;
  compact?: boolean;
}) {
  return (
    <div className={compact ? styles.compact : undefined}>
      {items.map(([question, answer], index) => {
        const answerId = `${idPrefix}-${index}`;
        const expanded = openItem === index;

        return (
          <div className={styles.item} key={question} data-open={expanded}>
            <h3>
              <button type="button" aria-controls={answerId} aria-expanded={expanded} onClick={() => onChange(expanded ? null : index)}>
                {!compact && <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}.</span>}
                <span>{question}</span>
                <span className={styles.icon} aria-hidden="true">+</span>
              </button>
            </h3>
            <div className={styles.answer} id={answerId} aria-hidden={!expanded}>
              <div><p>{answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CompactFaq({ items, idPrefix }: { items: Questions; idPrefix: string }) {
  const [openItem, setOpenItem] = useState<number | null>(null);

  return <FaqItems items={items} idPrefix={idPrefix} openItem={openItem} onChange={setOpenItem} compact />;
}
