import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./arrow-icon";
import HomeExperienceMotion from "./home-experience-motion";
import { services, socialProfiles } from "./site";
import styles from "./home-experience.module.css";

export default function HomeExperience() {
  return (
    <HomeExperienceMotion>
      <div className={styles.banner}>
        <p><strong>15<span>+</span></strong> Years of experiences of these industries!</p>
        <ul className={styles.chips} aria-label="Services">
          {services.map(({ id, label }) => (
            <li key={id}><Link href={`/services/${id}`}>{label}</Link></li>
          ))}
        </ul>
      </div>

      <div className={styles.stage}>
        <nav className={styles.social} aria-label="Social media profiles">
          {socialProfiles.map(({ href, label }) => (
            <Link key={label} href={href} aria-label={`${label} profile information`}>
              {label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>

        <div className={styles.artwork} aria-hidden="true">
          <Image className={styles.previewLeft} src="/home-experience/cta1-img-1.webp" width={309} height={207} alt="" />
          <Image className={styles.previewRight} src="/home-experience/cta1-img-2.webp" width={260} height={174} alt="" />
          <Image className={styles.reaching} src="/home-experience/reaching-hand.webp" width={885} height={468} alt="" />
          <Image className={styles.palm} src="/home-experience/open-palm.webp" width={853} height={544} alt="" />
        </div>

        <div className={styles.content}>
          <h2 id="experience-title">Let’s Work <span>Together!</span></h2>
          <div className={styles.actions}>
            <Link href="/contact" data-arrow-button>Get started today <span data-arrow-tile><ArrowIcon /></span></Link>
            <Link href="/contact">Book an appointment <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <a href="#home-testimonials" className={styles.cue}>
          <span aria-hidden="true" />Go Down
        </a>
      </div>
    </HomeExperienceMotion>
  );
}
