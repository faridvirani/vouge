"use client";

import { useEffect, useRef } from "react";
import styles from "./home-testimonials.module.css";

const quotes = {
  website: {
    title: "A clearer path through the site",
    review: "The first design made it easier to find the pages our readers cared about. By the time we reviewed it on mobile, we knew which details to keep and which to cut.",
    name: "Alex Morgan",
    role: "Editorial lead",
    initials: "AM",
  },
  process: {
    title: "We could see each decision take shape",
    review: "The early sketches gave our team something concrete to discuss. Seeing the navigation alongside real page copy made a big difference when we chose what to build first.",
    name: "Jordan Lee",
    role: "Product lead",
    initials: "JL",
  },
  identity: {
    title: "An identity we could use every day",
    review: "We needed a system that worked on a tiny label and on a full-page spread. The handoff showed us how to choose the right colors and layouts for both. We could make the next set of materials ourselves.",
    name: "Sam Rivera",
    role: "Studio founder",
    initials: "SR",
  },
  handoff: {
    title: "The handoff felt straightforward",
    review: "Our team could update a page and preview it without needing a developer for every change.",
    name: "Taylor Chen",
    role: "Operations lead",
    initials: "TC",
  },
};

function QuoteCard({ quote }: { quote: (typeof quotes)[keyof typeof quotes] }) {
  return (
    <article className={styles.quote} data-testimonial-reveal>
      <h3>{quote.title}</h3>
      <blockquote>{quote.review}</blockquote>
      <div className={styles.byline}>
        <span className={styles.initials} aria-hidden="true">{quote.initials}</span>
        <div>
          <strong>{quote.name}</strong>
          <span>{quote.role}</span>
        </div>
      </div>
    </article>
  );
}

function VideoCard({ clip, title }: { clip: "website" | "identity"; title: string }) {
  return (
    <figure className={styles.video} data-testimonial-reveal>
      <video
        src={`/testimonials/${clip}.mp4`}
        controls
        playsInline
        preload="none"
        poster={`/testimonials/${clip}.webp`}
        aria-label={`Silent sample video – ${title}`}
      />
      <figcaption className={styles.videoLink}>
        <a href={`/testimonials/${clip}.mp4`}>Open sample video<span className={styles.srOnly}> – {title}</span></a>
      </figcaption>
    </figure>
  );
}

export default function HomeTestimonials() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-testimonial-reveal", "visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    element.querySelectorAll("[data-testimonial-reveal]").forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="home-testimonials" className={styles.section} aria-labelledby="testimonial-title">
      <header className={styles.intro} data-testimonial-reveal>
        <p className={styles.label}><span aria-hidden="true">{"{"}<b>●</b>{"}"}</span> Testimonials</p>
        <h2 id="testimonial-title">What a client story can look like</h2>
        <p>Sample content. Names, quotes and videos are fictional.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.column}>
          <QuoteCard quote={quotes.website} />
          <VideoCard clip="website" title="Website walkthrough" />
        </div>
        <div className={styles.column}>
          <QuoteCard quote={quotes.process} />
          <QuoteCard quote={quotes.identity} />
        </div>
        <div className={styles.column}>
          <VideoCard clip="identity" title="Brand identity walkthrough" />
          <QuoteCard quote={quotes.handoff} />
        </div>
      </div>

      <div className={styles.strip} data-home-loop aria-hidden="true" />
    </section>
  );
}
