import ServiceWork from "../service-work";
import ServiceOfferings, { OfferingIcon } from "../service-offerings";
import HomeAwardsFaq from "../../home-awards-faq";
import ContactSection from "../../contact/contact-section";
import { ServiceConsultation, ServiceToolkit } from "../service-sections";
import Link from "next/link";
import { pageMetadata } from "../../site";
import { ServiceHero, ServiceOverview, ServiceProcess, ServiceReasons } from "../service-detail";
import styles from "./web-design.module.css";

const title = "Web Design & Development";
const consultation = "#contact-full-name";
const art = "/service-web";

export const metadata = pageMetadata(
  title,
  "/services/web-design",
  "Responsive website design, custom development, e-commerce and ongoing website support from Vouge Web Design.",
);

const benefits = [
  ["screen", "Modern & responsive design", "A consistent experience across screen sizes."],
  ["shield", "Scalable & secure development", "A maintainable foundation that can grow with you."],
  ["bolt", "SEO & speed optimization", "Clear site structure and lightweight pages."],
  ["support", "Ongoing support", "Help with updates and improvements after launch."],
] as const;

const offerings = [
  ["screen", "Website Design (UI/UX)", "Page layouts and prototypes built around your audience and brand."],
  ["code", "Custom Web Development", "A maintainable website built around your content and workflows."],
  ["cart", "E-commerce Development", "A storefront with product, cart and checkout experiences."],
  ["layers", "CMS Development", "An editing setup your team can use to manage content."],
  ["grid", "Web Applications", "Browser-based tools tailored to your business workflows."],
  ["support", "Maintenance & Support", "Updates, security upkeep and performance reviews."],
] as const;

const steps = [
  ["Discover & Plan", "Agree on goals, audience, scope and a delivery plan."],
  ["Design & Prototype", "Review page layouts and test key user journeys."],
  ["Develop & Test", "Build the site and check functionality, accessibility and speed."],
  ["Launch & Grow", "Prepare for launch, hand over the site and plan follow-up improvements."],
] as const;

const technologies = [
  ["react", "React"], ["nextjs", "Next.js"], ["typescript", "TypeScript"],
  ["nodejs", "Node.js"], ["wordpress", "WordPress"], ["shopify", "Shopify"], ["laravel", "Laravel"],
] as const;

const reasons = [
  "Clear business goals and project milestones",
  "Clean, scalable and maintainable code",
  "Mobile-first, responsive layouts",
  "Search-friendly structure and performance checks",
  "Support after launch",
];

const projectExamples = [
  ["commerce", "E-commerce Website"],
  ["corporate", "Corporate Website"],
  ["saas", "SaaS Web Application"],
] as const;

const questions = [
  ["How long does it take to build a website?", "Timing depends on the scope, content readiness and feedback. We discuss a target launch date and milestones during planning."],
  ["Can you redesign my existing website?", "Yes. We start by reviewing your current site, what you want to keep and where visitors need a better experience."],
  ["Will my website be mobile-friendly?", "We design responsive layouts and check key pages and interactions across desktop, tablet and phone sizes."],
  ["Do you provide support after the website is live?", "We can help with updates, maintenance and improvements. We discuss support needs and scope before launch."],
] as const;

function ConsultationLink() {
  return (
    <Link className={styles.button} href={consultation}>
      Get a Free Consultation <span aria-hidden="true">↗</span>
    </Link>
  );
}

export default function WebDesignPage() {
  return (
    <div className={`${styles.page} ${styles.webDesign}`}>
      <ServiceHero id="web-design-title" title={title} heading={<>Web Design &amp;<br /> Development</>} description="Build fast, secure websites that help your visitors take the next step." artwork={`${art}/hero.webp`}>
        <ConsultationLink />
        <a className={styles.secondary} href="#recent-work">View Project Examples</a>
      </ServiceHero>

      <ServiceOverview id="web-overview"
        title="Custom Websites That Grow Your Business"
        description="We design and develop responsive websites tailored to your brand, audience and goals. From corporate sites to web applications, we turn your requirements into a site your team can use and maintain."
        artwork={`${art}/developer.webp`} artworkAlt="Web developer working across two monitors"
        benefits={benefits} />

      <ServiceProcess id="web-process" title="From brief to launch" description="See what we’ll deliver and how you can give feedback at each step." steps={steps} />

      <ServiceOfferings id="web-offerings" title="Our Web Design & Development Services"
        items={offerings} renderIcon={OfferingIcon} />

      <ServiceWork id="recent-work" headingId="web-work" title="Web Project Examples"
        description="Three sample concepts for different business needs."
        projects={projectExamples.map(([file, title]) => ({ src: `${art}/${file}.webp`, title }))} />

      <ServiceReasons id="web-reasons" title="Web Solutions That Deliver Real Value" reasons={reasons}
        description="We work with you from planning and design through launch, with time to review decisions and prepare your team to manage the site."
        artwork={`${art}/devices.webp`} artworkAlt="The same website displayed on a laptop and a phone" />

      <ServiceToolkit id="web-tech" description="Technologies we use to build and maintain websites." tools={technologies.map(([file, name]) => ({ name, logo: `${art}/tech/${file}.svg` }))} />
      <ServiceConsultation id="web-consultation" description="Tell us what you want your next website to achieve." href={consultation} />
      <HomeAwardsFaq questions={questions} title="Web design FAQs" />
      <ContactSection heading="h2" compact />
    </div>
  );
}
