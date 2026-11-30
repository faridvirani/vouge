import ServiceOfferings, { OfferingIcon } from "../service-offerings";
import { ServiceOverview, ServiceProcess, ServiceReasons } from "../service-detail";
import HomeAwardsFaq from "../../home-awards-faq";
import ContactSection from "../../contact/contact-section";
import { ServiceConsultation } from "../service-sections";
import { pageMetadata } from "../../site";
import Image from "next/image";
import styles from "./placeholder.module.css";

export const metadata = pageMetadata(
  "Web Development",
  "/services/web-development",
  "Web Development at Vouge Web Design.",
);

export default function WebDevelopmentPage() {
  return (
    <>
      <section className={styles.page} aria-labelledby="web-development-title">
        <div className={styles.content}>
          <span className={styles.mark} aria-hidden="true">
            <Image src="/vouge-logo-icon.png" alt="" width={128} height={128} />
          </span>
          <h1 id="web-development-title" className={styles.title}>Web Development</h1>
        </div>
      </section>
      <ServiceOverview id="development-overview"
        title="Development built around your needs"
        description="Turn your requirements into a website your team can use and maintain. We plan the build around your content, workflows and launch goals."
        artwork="/service-web/developer.webp" artworkAlt="Developer working across two monitors"
        benefits={[
          ["code", "Custom builds", "Build around the features and integrations your site needs."],
          ["layers", "Content management", "Give your team a clear way to manage site content."],
          ["screen", "Responsive layouts", "Check key journeys across screen sizes."],
          ["launch", "Launch and handover", "Prepare the release and hand over the site to your team."],
        ]} />
      <ServiceProcess id="development-process" title="How we build your website" steps={[
        ["Scope", "Define requirements and agree on priorities."],
        ["Plan", "Map out the build, milestones and integrations."],
        ["Build & test", "Develop the site and check key journeys across devices."],
        ["Launch", "Prepare the release and hand over the site."],
      ]} />
      <ServiceOfferings id="development-offerings" title="Web development services" renderIcon={OfferingIcon} items={[
        ["code", "Custom website development", "Build pages and features around your content and workflows."],
        ["layers", "Content management", "Set up editing tools so your team can update the site."],
        ["link", "Integrations", "Connect the site to the tools your business uses."],
        ["bolt", "Performance improvements", "Review page speed and address issues that slow visitors down."],
      ]} />
      <ServiceReasons id="development-reasons" title="A site your team can maintain" reasons={[
        "Clear scope and milestones before development begins",
        "Testing across screen sizes before release",
        "A handover that prepares your team to manage the site",
      ]} />
      <ServiceConsultation id="development-consultation" description="Tell us what you need to build or improve." href="#contact-full-name" />
      <HomeAwardsFaq />
      <ContactSection heading="h2" compact />
    </>
  );
}
