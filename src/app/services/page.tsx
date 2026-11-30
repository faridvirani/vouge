import HomeAwardsFaq from "../home-awards-faq";
import Image from "next/image";
import Link from "next/link";
import hero from "../about/about.module.css";
import ContactSection from "../contact/contact-section";
import HomeServices from "../services-preview/home-services";
import { ServiceProcess } from "./service-detail";
import motion from "./services-page.module.css";
import { ServiceConsultation, ServiceToolkit } from "./service-sections";
import whyStyles from "./why-choose.module.css";
import { pageMetadata } from "../site";

export const metadata = pageMetadata(
  "Our Services",
  "/services",
  "Web design, web development, SEO, digital marketing and branding at Vouge Web Design.",
);

const benefits = [
  ["Start with your goals", "We learn about your business and audience before agreeing on a direction."],
  ["Design and build together", "We carry the design through development so the finished experience serves the same goals."],
  ["Improve after launch", "We review what works and identify what to refine as your needs evolve."],
];

const technologies = [
  { name: "React", logo: "/service-web/tech/react.svg" },
  { name: "Next.js", logo: "/service-web/tech/nextjs.svg" },
  { name: "TypeScript", logo: "/service-web/tech/typescript.svg" },
  { name: "Node.js", logo: "/service-web/tech/nodejs.svg" },
  { name: "Tailwind CSS", logo: "/service-web/tech/tailwindcss.svg" },
];

export default function ServicesPage() {
  return (
    <>
      <section className={`${hero.hero} ${motion.hero}`} aria-labelledby="services-page-heading">
        <div className={hero.portrait}>
          <Image src="/vouge-hero-portrait.webp" alt="" fill preload unoptimized />
        </div>
        <span className={motion.brandMark} aria-hidden="true">
          <Image src="/vouge-icon.png" alt="" width={64} height={64} />
        </span>
        <div className={hero.heading}>
          <h1 id="services-page-heading">Our Services</h1>
          <nav className={hero.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Services</span>
          </nav>
        </div>
      </section>
      <HomeServices standalone />
      <ServiceProcess id="services-process" title="How we work" steps={[
        ["Discover", "Learn about your goals, audience and current challenges."],
        ["Plan", "Agree on priorities, scope and next steps."],
        ["Create", "Build the work and review it with you as it takes shape."],
        ["Launch & improve", "Prepare for rollout and identify what to refine over time."],
      ]} />

      <section aria-labelledby="why-choose-us" className={whyStyles.section}>
        <div className={whyStyles.layout}>
          <div className={whyStyles.intro}>
            <p className={whyStyles.eyebrow}>A thoughtful process</p>
            <h2 id="why-choose-us" className={whyStyles.title}>Why choose Vouge?</h2>
            <p className={whyStyles.description}>Bring design, development and digital marketing together around the needs of your business.</p>
          </div>
          <div className={whyStyles.photo}>
            <Image src="/home-features/studio.webp" alt="" fill sizes="(min-width: 1024px) 34vw, calc(100vw - 48px)" />
          </div>
          <dl className={whyStyles.benefits}>
            {benefits.map(([name, description]) => (
              <div className={whyStyles.benefit} key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ServiceToolkit id="technologies" description="Tools we use to design and build for the web." tools={technologies} />
      <ServiceConsultation id="consultation" description="Tell us what you would like to build and where you need help." href="#contact-full-name" />

      <HomeAwardsFaq />
      <ContactSection heading="h2" compact />
    </>
  );
}
