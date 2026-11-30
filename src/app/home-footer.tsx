"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { logoPath, primaryLinks, services, siteName, socialProfiles } from "./site";
import styles from "./home-footer.module.css";

const serviceLinks = services.map(({ id, label }) => ({ href: `/services/${id}`, label }));
const socialLinks = socialProfiles.map(({ href, label }) => ({ href, label: `${label} (profile info)` }));

function FooterLinks({ title, links }: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title} className={styles.links}>
      <h2>{title}</h2>
      <ul>
        {links.map(({ href, label }) => (
          <li key={label}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <section className={styles.newsletter} aria-labelledby="footer-newsletter">
      <h2 id="footer-newsletter"><span className={styles.bell} aria-hidden="true" /> Newsletter</h2>
      <p>Get web design tips and Vouge updates.</p>
      <form onSubmit={subscribe}>
        <label className={styles.srOnly} htmlFor="footer-email">Email address</label>
        <input
          id="footer-email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          aria-describedby="footer-newsletter-note"
          required
          onChange={() => setSubmitted(false)}
        />
        <button type="submit">Subscribe</button>
      </form>
      <p id="footer-newsletter-note" className={styles.note} role="status">
        {submitted ? "Signup preview complete. No email was sent." : "Newsletter form preview. No email will be sent."}
      </p>
    </section>
  );
}

export default function HomeFooter() {
  const logo = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const target = logo.current;
    if (!target || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        target.dataset.reveal = "entered";
        observer.disconnect();
      }
    });
    target.dataset.reveal = "waiting";
    observer.observe(target);
    return () => {
      observer.disconnect();
      delete target.dataset.reveal;
    };
  }, []);

  function backToTop() {
    document.getElementById("main-content")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <footer className={styles.footer} aria-label="Vouge footer">
      <div className={styles.wave} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.columns}>
          <Newsletter />
          <FooterLinks title="Quick Navigation" links={serviceLinks} />
          <FooterLinks title="Main Pages" links={primaryLinks} />
          <FooterLinks title="Social Media" links={socialLinks} />
          <Link className={styles.contact} href="/site-information#email">hi@vouge.example <span>(sample address)</span></Link>
        </div>
        <Link ref={logo} className={styles.logo} href="/" aria-label="Vouge Web Design home">
          <span className={styles.logoWindow}>
            <Image src={logoPath} alt="" width={5850} height={1665} unoptimized />
          </span>
        </Link>
        <div className={styles.legal}>
          <span>© 2026 {siteName}</span>
          <span>Designed by Vouge</span>
          <Link href="/site-information#privacy">Privacy Policy</Link>
        </div>
      </div>
      <button className={styles.backTop} type="button" onClick={backToTop} aria-label="Back to top">
        <span aria-hidden="true" />
      </button>
    </footer>
  );
}

