"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { logoPath, services } from "../site";
import styles from "./contact.module.css";

type RequiredField = "fullName" | "email";
type FieldErrors = Partial<Record<RequiredField, string>>;

function Arrow() {
  return <span className={styles.endCap} data-arrow-tile aria-hidden="true">
    <svg viewBox="0 0 28 22" width="28" height="22">
      <path d="M1 11H26M17 2L26 11L17 20" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 3.7" />
    </svg>
  </span>;
}

function SupportMark() {
  return <span className={styles.supportMark} aria-hidden="true">
    <Image src={logoPath} width={5850} height={1665} alt="" unoptimized />
  </span>;
}

function ProjectPreview() {
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--tilt-x", `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 7}deg`);
    card.style.setProperty("--tilt-y", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 9}deg`);
  }

  function resetTilt(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return <div className={styles.preview} data-project-preview aria-hidden="true"
    onPointerMove={tilt} onPointerLeave={resetTilt}>
    <div className={styles.previewLayers}>
      <div className={`${styles.mockPage} ${styles.mockBack}`}>
        <div className={styles.mockNav}>FIELDWORK <span>STUDIO</span></div>
        <strong>Room to<br />grow.</strong>
        <div className={styles.mockOrb} />
        <div className={styles.mockLines} />
      </div>
      <div className={`${styles.mockPage} ${styles.mockMiddle}`}>
        <div className={styles.mockNav}>EMBER <span>DESIGN</span></div>
        <strong>Make a<br />mark.</strong>
        <div className={styles.mockOrb} />
        <div className={styles.mockLines} />
      </div>
      <div className={styles.monitor}>
        <div className={`${styles.mockPage} ${styles.mockFront}`}>
          <div className={styles.mockNav}>FORMA <span>ARCHITECTURE</span></div>
          <strong>Built around<br />you.</strong>
          <div className={styles.mockOrb} />
          <div className={styles.mockLines} />
        </div>
      </div>
    </div>
  </div>;
}

export default function ContactSection({ heading: Heading = "h1", compact = false }: { heading?: "h1" | "h2"; compact?: boolean }) {
  const section = useRef<HTMLDivElement>(null);
  const fullName = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const submission = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");

  useEffect(() => {
    const elements = section.current?.querySelectorAll("[data-contact-reveal]");
    if (!elements || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-contact-reveal", "visible");
        observer.unobserve(target);
      }
    }, { threshold: 0.05 });

    for (const element of elements) {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.setAttribute("data-contact-reveal", "waiting");
        observer.observe(element);
      } else {
        element.setAttribute("data-contact-reveal", "visible");
      }
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (submission.current !== null) clearTimeout(submission.current);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submission.current !== null) return;

    const nameInput = fullName.current!;
    const emailInput = email.current!;
    const nextErrors: FieldErrors = {};
    if (!nameInput.value.trim()) nextErrors.fullName = "Enter your full name.";
    if (!emailInput.validity.valid) nextErrors.email = "Enter a valid email address.";
    setErrors(nextErrors);

    if (nextErrors.fullName || nextErrors.email) {
      setStatus("idle");
      (nextErrors.fullName ? nameInput : emailInput).focus();
      return;
    }

    const form = event.currentTarget;
    setStatus("pending");
    submission.current = setTimeout(() => {
      submission.current = null;
      form.reset();
      setStatus("success");
    }, 650);
  }

  function clearFeedback(field?: RequiredField) {
    if (field && errors[field]) setErrors({ ...errors, [field]: undefined });
    if (status === "success") setStatus("idle");
  }

  return (
    <div ref={section} className={styles.contact}>
      <div className={`${styles.layout} grid`}>
        <div className="grid content-start gap-[16px]">
          <div className={`${styles.supportCards} grid`} data-contact-reveal>
            <section className={styles.assistance} aria-labelledby="contact-assistance">
              <h2 id="contact-assistance">Need more assistance?</h2>
              <p>Book a personalized call</p>
              <div className={styles.assistanceActions}>
                <a className={styles.cta} data-arrow-button={compact || undefined} href="#contact-full-name" onClick={(event) => {
                  if (message.current?.disabled || !fullName.current) return;
                  event.preventDefault();
                  if (message.current && !message.current.value.trim()) {
                    message.current.value = "I’d like to schedule an introductory call.";
                  }
                  clearFeedback();
                  fullName.current.focus();
                }}><span>Schedule a call</span><Arrow /></a>
                <p className={styles.emailLine}>Or email us at <Link href="/site-information#email">hi@vouge.example</Link> <small>(sample address)</small></p>
              </div>
            </section>
            <div className={`${styles.profile} grid place-content-center text-center`}>
              <SupportMark />
              <p>Hi, we’re the<br /><strong>Vouge team</strong></p>
              <span>Project support</span>
            </div>
          </div>
          <section className={styles.projects} aria-labelledby="contact-projects" data-contact-reveal>
            <div className={`${styles.projectHeader} flex flex-wrap items-center justify-between gap-[16px]`}>
              <h2 id="contact-projects">Explore our projects</h2>
              <a className={styles.cta} data-arrow-button={compact || undefined} href="#contact-full-name"><span>Get started</span><Arrow /></a>
            </div>
            <ProjectPreview />
          </section>
        </div>

        <section className={styles.formPanel} aria-labelledby="contact-heading" data-contact-reveal>
          <p className={styles.indicator}>Response time varies</p>
          <Heading id="contact-heading">Tell us about your project</Heading>
          <form noValidate onSubmit={submit}>
            <fieldset disabled={status === "pending"} aria-busy={status === "pending"}>
              <div className={`${styles.fields} grid`}>
                <div>
                  <label htmlFor="contact-full-name">Full name <span aria-hidden="true">*</span></label>
                  <input id="contact-full-name" name="fullName" ref={fullName} required autoComplete="name"
                    aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "contact-name-error" : undefined}
                    onChange={() => clearFeedback("fullName")} />
                  {errors.fullName && <p id="contact-name-error" className={styles.error}>{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
                  <input id="contact-email" name="email" ref={email} type="email" required autoComplete="email"
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined}
                    onChange={() => clearFeedback("email")} />
                  {errors.email && <p id="contact-email-error" className={styles.error}>{errors.email}</p>}
                </div>
                <div className={`${styles.selects} grid grid-cols-2`}>
                  <div>
                    <label htmlFor="contact-budget">Budget</label>
                    <select id="contact-budget" name="budget" defaultValue="" onChange={() => clearFeedback()}>
                      <option value="">Select a range</option>
                      <option>Under $5,000</option>
                      <option>$5,000–$10,000</option>
                      <option>Over $10,000</option>
                      <option>Still deciding</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-service">Service interest</label>
                    <select id="contact-service" name="service" defaultValue="" onChange={() => clearFeedback()}>
                      <option value="">Select a service</option>
                      {services.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                      <option value="unsure">Still deciding</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message">Your message</label>
                  <textarea id="contact-message" name="message" ref={message} rows={3} onChange={() => clearFeedback()} />
                </div>
                <label className={styles.newsletter}>
                  <input type="checkbox" name="newsletter" onChange={() => clearFeedback()} /> Subscribe to the newsletter
                </label>
              </div>
              <div className={`${styles.formBottom} flex flex-wrap items-center justify-between gap-[16px]`}>
                <div className="flex items-center gap-[12px]">
                  <SupportMark />
                  <div><strong>Vouge team</strong><br /><span>Project support</span></div>
                </div>
                <button className={styles.cta} data-arrow-button={compact || undefined} type="submit"><span>{status === "pending" ? "Submitting…" : "Submit Now"}</span><Arrow /></button>
              </div>
            </fieldset>
            <p className={styles.formNotice} role="status">
              {status === "success" ? "Inquiry complete. Your details stayed in this browser." : "Form preview. Use sample details to try it."}
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
