import Image from "next/image";
import Link from "next/link";
import ContactSection from "../contact/contact-section";
import HomeAbout from "../home-about";
import HomePress from "../home-press";
import HomeTeam from "../home-team";
import { pageMetadata } from "../site";
import styles from "./about.module.css";

export const metadata = pageMetadata(
  "About",
  "/about",
  "Learn how Vouge Web Design brings design, development and digital marketing together.",
);

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="about-heading">
        <div className={styles.portrait}>
          <Image src="/vouge-hero-portrait.webp" alt="" fill preload unoptimized />
        </div>
        <div className={styles.heading}>
          <h1 id="about-heading">About</h1>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </nav>
        </div>
      </section>
      <HomeAbout standalone />
      <HomeTeam />
      <ContactSection heading="h2" compact />
      <HomePress />
    </>
  );
}
