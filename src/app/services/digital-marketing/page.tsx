import ServiceOfferings, { OfferingIcon } from "../service-offerings";
import HomeAwardsFaq from "../../home-awards-faq";
import { ServiceConsultation, ServiceToolkit } from "../service-sections";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "../../contact/contact-section";
import { pageMetadata } from "../../site";
import { Icon, SectionTitle, ServiceHero, ServiceOverview, ServiceProcess, ServiceReasons } from "../service-detail";
import detail from "../web-design/web-design.module.css";
import styles from "./marketing.module.css";

const title = "Digital Marketing";
const art = "/service-marketing";
const platforms = [
  ["google-ads", "Google Ads"],
  ["meta-icon", "Meta"],
  ["instagram-icon", "Instagram"],
  ["youtube-icon", "YouTube"],
  ["linkedin-icon", "LinkedIn"],
  ["tiktok-icon", "TikTok"],
] as const;

export const metadata = pageMetadata(
  title,
  "/services/digital-marketing",
  "Plan, launch and measure digital marketing campaigns with Vouge Web Design.",
);

const benefits = [
  ["target", "Reach the Right Audience", "Target the people most likely to need what you offer."],
  ["bars", "Increase Conversions", "Make it easier for interested visitors to take the next step."],
  ["megaphone", "Build Brand Authority", "Build recognition with a consistent message across channels."],
] as const;

const services = [
  ["google-ads", "PPC Advertising", "Reach customers through paid campaigns tailored to your goals."],
  ["search", "SEO Marketing", "Help the right customers find your business in search."],
  ["meta-icon", "Social Media Marketing", "Create and promote content where your audience spends time."],
  ["pen", "Content Marketing", "Answer customer questions with useful, relevant content."],
  ["envelope", "Email Marketing", "Stay in touch with subscribers through timely, relevant email."],
  ["bars", "Analytics & Reporting", "Track campaign performance and decide where to improve."],
] as const;

const steps = [
  ["Discover & Plan", "Review your goals, audience and current marketing."],
  ["Create & Execute", "Build campaign assets and launch across the agreed channels."],
  ["Measure & Optimize", "Review performance and refine targeting and creative."],
  ["Grow & Scale", "Put more of your budget behind what works."],
] as const;

const results = [
  ["people", "Lead Generation", "+320%", "Qualified inquiries"],
  ["trend", "Website Traffic", "+185%", "Visits by channel"],
  ["cursor", "Engagement", "+278%", "Meaningful interactions"],
  ["coins", "ROI", "3.8×", "Return on investment"],
] as const;

const reasons = [
  "A strategy tailored to your business",
  "Campaign planning and creative in one team",
  "Clear reporting on spend and performance",
  "A focus on leads, sales and long-term growth",
  "Ongoing optimization based on campaign data",
];

const questions = [
  ["Which digital marketing services do you offer?", "We can help with paid advertising, SEO, social media, content, email and reporting. We’ll agree on the channels and scope with you."],
  ["How long does it take to see results?", "The timing depends on your channels, budget and starting point. Paid campaigns can start gathering data once they launch, while search and content usually need more time."],
  ["Do you work with a specific budget?", "Tell us your budget and goals. We’ll discuss which channels make sense and distinguish campaign costs from ad spend."],
  ["Will I get regular performance reports?", "Yes. We’ll agree on what to track and how often to review performance when we plan the campaign."],
] as const;

function StrategyLink() {
  return (
    <Link className={detail.button} href="#marketing-inquiry">
      Get a Free Strategy Call <span aria-hidden="true">↗</span>
    </Link>
  );
}

export default function DigitalMarketingPage() {
  const showExamples = process.env.NODE_ENV === "development";

  return (
    <>
      <div className={`${detail.page} ${styles.page}`}>
        <ServiceHero id="marketing-title" title={title}
          description="Reach the right audience, generate more inquiries and see how your campaigns perform."
          artwork={`${art}/hero.webp`} artworkClass={styles.heroArtwork}
          artworkOverlay={
            <ul className={styles.platforms} aria-label="Marketing platforms" role="list">
              {platforms.map(([file, name]) => (
                <li key={file}><Image src={`${art}/${file}.svg`} alt={name} width={32} height={32} unoptimized /></li>
              ))}
            </ul>
          }>
          <StrategyLink />
          <Link className={detail.secondary} href="/pricing">View Packages</Link>
        </ServiceHero>

        <ServiceOverview id="marketing-overview"
          title="Grow Your Business Online with Strategic Digital Marketing"
          description="We plan and manage campaigns that connect your business with the right people and help turn interest into inquiries and sales."
          artwork={`${art}/team.webp`} artworkAlt="Marketing team reviewing a campaign together"
          benefits={benefits} />

        <ServiceProcess id="marketing-process" title="Our Digital Marketing Process"
          description="We plan, launch and refine campaigns around the outcomes that matter to your business."
          steps={steps} />

        <ServiceOfferings id="marketing-services" title="Digital Marketing Services"
          description="Choose the channels that fit your goals and see how each contributes to your campaign."
          items={services} renderIcon={(mark) => mark === "google-ads" || mark === "meta-icon"
            ? <span className={detail.icon}><Image src={`${art}/${mark}.svg`} alt="" width={26} height={26} unoptimized /></span>
            : OfferingIcon(mark)} />

        <section className={styles.results} aria-labelledby="marketing-results">
          <div>
            <SectionTitle id="marketing-results" label="Results">What We Measure</SectionTitle>
            <p>{showExamples ? "Illustrative figures for internal review." : "We agree on what to measure before your campaign launches."}</p>
          </div>
          <ul className={styles.measurements} role="list">
            {results.map(([icon, heading, value, description]) => (
              <li key={heading}>
                <Icon name={icon} />
                {showExamples && <strong>{value}</strong>}
                <h3>{heading}</h3>
                {!showExamples && <p>{description}</p>}
              </li>
            ))}
          </ul>
        </section>

        <ServiceReasons id="marketing-reasons" title="Your Digital Marketing Partner" reasons={reasons}
          description="Work with one team to plan campaigns, produce creative and review the results."
          artwork={`${art}/campaign.webp`} artworkAlt="Phone displaying a sample sneaker campaign">
          <Link href="/about">Learn more about Vouge</Link>
        </ServiceReasons>

        <ServiceToolkit id="marketing-tools" title="Marketing platforms" description="Platforms we use to reach and understand your audience." tools={platforms.map(([file, name]) => ({ name, logo: `${art}/${file}.svg` }))} />
        <ServiceConsultation id="marketing-strategy" description="Tell us who you want to reach and what you want your campaigns to achieve." href="#marketing-inquiry" />
      </div>
      <HomeAwardsFaq questions={questions} title="Digital marketing FAQs" />
      <div id="marketing-inquiry" className={styles.inquiry} tabIndex={-1}>
        <ContactSection heading="h2" compact />
      </div>
    </>
  );
}
