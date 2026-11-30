import ServiceWork from "../service-work";
import DeliverablesSlider from "./deliverables-slider";
import ServiceOfferings, { OfferingIcon } from "../service-offerings";
import HomeAwardsFaq from "../../home-awards-faq";
import { ServiceConsultation } from "../service-sections";
import Image from "next/image";
import ContactSection from "../../contact/contact-section";
import { pageMetadata } from "../../site";
import { SectionTitle, ServiceHero, ServiceOverview, ServiceProcess, ServiceReasons } from "../service-detail";
import detail from "../web-design/web-design.module.css";
import styles from "./branding.module.css";

const title = "Branding & Creative Design";
const art = "/service-branding";

export const metadata = pageMetadata(
  title,
  "/services/branding",
  "Build a recognizable brand with creative design, strategy and visual identity from Vouge Web Design.",
);

const benefits = [
  ["diamond", "Distinctive Visual Identity", "Memorable design that sets your brand apart."],
  ["target", "Strategic Brand Positioning", "Clear messaging and a brand story that resonates."],
  ["layers", "Consistent Brand Systems", "A unified look and feel across touchpoints."],
  ["bolt", "Creative Execution", "Design that brings your brand to life."],
] as const;

const offerings = [
  ["mountains", "Logo Design", "Custom marks that express your brand’s identity.", "#logo-suite"],
  ["layers", "Brand Strategy", "Positioning and messaging grounded in your business and audience.", "#branding-process"],
  ["nib", "Visual Identity", "A visual language built from color, type and imagery.", "#branding-deliverables"],
  ["book", "Brand Guidelines", "A practical guide to keeping your brand consistent.", "#brand-book"],
  ["box", "Packaging Design", "Packaging that fits your product and brand.", "#packaging"],
  ["hashtag", "Social Media Branding", "Branded templates and visuals for social channels.", "#social-templates"],
] as const;

const steps = [
  ["Discover & Research", "Learn about your business, market and audience."],
  ["Strategy & Concept", "Define your position and explore creative directions."],
  ["Design & Identity", "Build your visual identity, assets and brand system."],
  ["Launch & Grow", "Prepare the brand package and support your rollout."],
] as const;

const deliverables = [
  ["logo-suite", "Logo Suite", "Glowing orange mountain mark on black"],
  ["typography", "Typography System", "White type specimen on black"],
  ["color-palette", "Color Palette", "Orange, coral and ivory color swatches"],
  ["brand-book", "Brand Book", "Black Veyra brand guide with orange mountains"],
  ["stationery", "Business Stationery", "Orange and ivory Veyra cards and stationery"],
  ["social-templates", "Social Templates", "Veyra social artwork displayed on a phone"],
  ["packaging", "Packaging Design", "Black box with an orange mountain motif"],
  ["digital-assets", "Digital Assets", "Laptop and printed card showing the Veyra identity"],
];

const reasons = [
  "Research-led strategy grounded in your audience",
  "Memorable design systems that build recognition and trust",
  "Consistency across brand touchpoints and platforms",
  "Scalable assets that grow with your business",
  "A long-term focus on brand value and business growth",
];

const projects = [
  ["novara", "Fashion Brand Identity", "Novara fashion branding on a canvas tote"],
  ["pinecrest", "Real Estate Brand Refresh", "Gold Pinecrest signage on a dark building façade"],
  ["fluxar", "SaaS Brand System", "Fluxar branding with purple waves on a laptop screen"],
];

const questions = [
  ["What is included in a branding package?", "A package can include strategy, a logo suite, color and typography, brand guidelines and templates. We’ll agree on the deliverables with you before design begins."],
  ["Can you redesign an existing brand?", "Yes. We’ll review your current identity, decide what to keep and update the assets that need to change."],
  ["Do you provide brand guidelines?", "Yes. Guidelines can cover logo use, color, typography and examples to help your team apply the identity consistently."],
  ["How long does a branding project take?", "Timing depends on the scope, the number of deliverables and how quickly feedback is available. We’ll agree on milestones at the start."],
] as const;

function ConsultationLink() {
  return (
    <a className={`${detail.button} ${styles.consultation}`} href="#branding-contact">
      Get a Free Consultation <span aria-hidden="true">→</span>
    </a>
  );
}

export default function BrandingPage() {
  return (
    <>
      <div className={`${detail.page} ${styles.page}`}>
        <ServiceHero id="branding-title" title={title}
          heading={<>Branding &amp;<br />Creative Design</>}
          description="Build a memorable brand identity that connects with your audience and tells your story."
          artwork={`${art}/hero-vouge.webp`} artworkClass={styles.heroArtwork}
          artworkAlt="Veyra laptop with orange mountain artwork, shopping bag, box, cup, notebook, pen and printed cards">
          <ConsultationLink />
          <a className={detail.secondary} href="#branding-work"><span aria-hidden="true">▷</span> View Our Work</a>
        </ServiceHero>

        <ServiceOverview id="branding-overview"
          title="Build a Brand That Stands Out"
          description="Vouge builds visual identities around what makes your business distinct, so people can recognize your brand wherever they find it."
          artwork={`${art}/team.webp`} artworkAlt="Designers reviewing printed brand concepts in a studio"
          benefits={benefits} />

        <ServiceProcess id="branding-process" title="A Strategic Branding Process" steps={steps} />

        <ServiceOfferings id="branding-offerings" title="Our Branding & Creative Design Services"
          description="Strategy, design and assets for a consistent brand."
          items={offerings} renderIcon={OfferingIcon} />

        <section className={styles.deliverableGallery} aria-labelledby="branding-deliverables">
          <SectionTitle id="branding-deliverables" label="Brand Deliverables">A Brand System You Can Put to Work</SectionTitle>
          <p>Explore how the Veyra concept carries one visual identity from logo and typography through print and digital assets.</p>
          <DeliverablesSlider>
            {deliverables.map(([file, heading, alt]) => (
              <li key={file} id={file} tabIndex={-1}>
                <Image src={`${art}/${file}.webp`} alt={alt} width={320} height={320} unoptimized />
                <h3>{heading}</h3>
              </li>
            ))}
          </DeliverablesSlider>
        </section>

        <ServiceReasons id="branding-reasons" title="Brand Solutions That Create Real Impact" reasons={reasons}
          artwork={`${art}/approach.webp`} artworkAlt="Veyra identity applied to a laptop, phone, bottle, box and stationery" />

        <ServiceWork id="branding-work" headingId="branding-projects" title="Branding Project Examples"
          description="Illustrative concepts showing how a brand identity works across different formats."
          projects={projects.map(([file, title, alt]) => ({ src: `${art}/${file}.webp`, title, alt }))} />

        <ServiceConsultation id="branding-banner" description="Tell us what you want your brand to communicate." href="#branding-contact" />
      </div>
      <HomeAwardsFaq questions={questions} title="Branding FAQs" />
      <div id="branding-contact" className={styles.contact} tabIndex={-1}>
        <ContactSection heading="h2" compact />
      </div>
    </>
  );
}
