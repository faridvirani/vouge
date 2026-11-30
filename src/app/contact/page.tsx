import Image from "next/image";
import Link from "next/link";
import hero from "../about/about.module.css";
import { pageMetadata } from "../site";
import ContactSection from "./contact-section";
import styles from "./contact.module.css";

export const metadata = pageMetadata("Contact Us", "/contact", "Contact at Vouge Web Design.");

const sampleLocation = "75949, USA";
const mapDestination = encodeURIComponent(sampleLocation);

export default function ContactPage() {
  return (
    <>
      <section className={hero.hero} aria-labelledby="contact-page-heading">
        <div className={hero.portrait}>
          <Image src="/vouge-hero-portrait.webp" alt="" fill preload unoptimized />
        </div>
        <div className={hero.heading}>
          <h1 id="contact-page-heading">Contact Us</h1>
          <nav className={hero.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
        </div>
      </section>
      <ContactSection heading="h2" />
      <section className={styles.sampleContact} aria-labelledby="sample-contact-heading">
        <div className={styles.sampleContactInner}>
          <h2 id="sample-contact-heading">Contact details</h2>
          <p>These are sample details for illustration. Use the contact form above for project inquiries.</p>
          <ul className={styles.sampleActions}>
            <li>
              <a href="tel:000">
                <strong>Call</strong>
                <span>000</span>
              </a>
            </li>
            <li>
              <a href="mailto:info@example.com">
                <strong>Email</strong>
                <span>info@example.com</span>
              </a>
            </li>
            <li>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapDestination}`}>
                <strong>Directions</strong>
                <span>{sampleLocation}</span>
              </a>
            </li>
          </ul>
          <iframe
            className={styles.sampleMap}
            title={`Map of ZIP code ${sampleLocation}`}
            src={`https://www.google.com/maps?q=${mapDestination}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </>
  );
}
