import ServiceOfferings, { OfferingIcon } from "../service-offerings";
import HomeAwardsFaq from "../../home-awards-faq";
import ContactSection from "../../contact/contact-section";
import { ServiceConsultation, ServiceToolkit } from "../service-sections";
import Link from "next/link";
import { pageMetadata } from "../../site";
import { SectionTitle, ServiceHero, ServiceOverview, ServiceProcess, ServiceReasons } from "../service-detail";
import detail from "../web-design/web-design.module.css";
import styles from "./seo.module.css";

const title = "SEO Optimization";
const imageRoot = "/service-seo";

export const metadata = pageMetadata(
  title,
  "/services/seo",
  "Improve your search visibility with SEO audits, keyword research, technical fixes and clear reporting from Vouge Web Design.",
);

const benefits = [
  ["screen", "Higher Search Rankings", "Make it easier for customers to find the products and services you offer."],
  ["target", "Qualified Organic Traffic", "Reach people already searching for what your business does."],
  ["trend", "Long-Term Growth", "Build a search presence you can improve as your business grows."],
] as const;

const services = [
  ["search", "SEO Audit & Strategy", "Find what’s holding your site back and prioritize the fixes."],
  ["bars", "Keyword Research", "Find the terms your customers use and map them to the right pages."],
  ["document", "On-Page SEO", "Improve titles, content, internal links and page structure."],
  ["link", "Off-Page SEO", "Identify relevant link opportunities that can build your site’s authority."],
  ["gear", "Technical SEO", "Improve crawlability, indexing and page performance."],
  ["trend", "SEO Reporting", "Track search visibility, organic visits and the actions visitors take."],
] as const;

const steps = [
  ["Analyze & Plan", "Review your site, your search competitors and the opportunities worth pursuing."],
  ["Optimize", "Fix technical issues and improve the pages your customers need."],
  ["Build Authority", "Create useful content and identify relevant sites that could link to it."],
  ["Track & Grow", "Monitor performance and use what we learn to guide the next round of work."],
] as const;

const measures = [
  ["Traffic", "Organic Visits"],
  ["Visibility", "Keyword Rankings"],
  ["Inquiries", "Leads From Search"],
  ["Experience", "Client Feedback"],
] as const;

const tools = [
  ["googleanalytics.svg", "Google Analytics"],
  ["googlesearchconsole.svg", "Search Console"],
  ["semrush.svg", "Semrush"],
  ["ahrefs.webp", "Ahrefs"],
  ["moz.svg", "Moz"],
  ["screamingfrog.webp", "Screaming Frog"],
] as const;

const reasons = [
  "Priorities backed by search and site data",
  "Clear reporting on changes and performance",
  "Technical and content SEO in one plan",
  "Work aligned with Google Search guidelines",
  "A focus on long-term search visibility",
];

const questions = [
  ["How long does it take to see SEO results?", "Search changes take time to be discovered and reflected in results. Your starting point, competition and the scope of the work affect the timeline. We use your baseline to agree on what to track."],
  ["Do you guarantee #1 rankings on Google?", "No. Google controls its rankings. We improve what we can measure and influence, including crawlability, content relevance and the quality of the visitor experience."],
  ["Will SEO work for my business type?", "SEO can help when customers search for what you offer. An audit helps us understand that demand and which pages or local listings are worth improving."],
  ["What is included in your SEO service?", "We start with an audit and plan. Depending on what your site needs, the scope can include keyword research, on-page changes, technical fixes, link opportunities and reporting."],
] as const;

function AuditLink() {
  return (
    <Link className={detail.button} href="#contact-full-name">
      Get a Free SEO Audit <span aria-hidden="true">↗</span>
    </Link>
  );
}

export default function SeoPage() {
  return (
    <div className={`${detail.page} ${styles.page}`}>
      <ServiceHero id="seo-title" title={title}
        description="Help the right customers find you in search and turn organic visits into inquiries."
        artwork={`${imageRoot}/hero.webp`} artworkClass={styles.heroArtwork}>
        <AuditLink />
        <Link className={detail.secondary} href="/pricing">View Pricing</Link>
      </ServiceHero>

      <ServiceOverview id="seo-overview"
        title="Grow Organically with Strategic SEO"
        description="We improve how search engines understand your site and make it easier for customers to find what they need. We start with the fixes that matter most to your business."
        artwork={`${imageRoot}/workspace.webp`} artworkAlt="SEO analyst reviewing search results at a workstation"
        benefits={benefits} />

      <ServiceProcess id="seo-process" title="How We Improve Your Search Visibility"
        description="We start with an audit, agree on priorities and use reporting to guide ongoing improvements."
        steps={steps} />

      <ServiceOfferings id="seo-services" title="Comprehensive SEO for Your Business"
        description="From technical fixes to content and reporting, we make it clear what needs work and what to tackle first."
        items={services} renderIcon={OfferingIcon} />

      <section className={styles.results} aria-labelledby="seo-results">
        <div>
          <SectionTitle id="seo-results" label="Results">What We Track</SectionTitle>
          <p>We agree on what to measure up front so you can see where search is helping your business.</p>
        </div>
        <div className={styles.measurePanel}>
          <ul role="list">
            {measures.map(([name, measure]) => <li key={name}><strong>{name}</strong><span>{measure}</span></li>)}
          </ul>
        </div>
        <div className={styles.reporting}>
          <SectionTitle id="seo-reporting" label="SEO in Practice">From Search Data to an Action Plan</SectionTitle>
          <p>We use search and site data to identify pages with room to improve, then track how those pages perform after changes.</p>
        </div>
      </section>
      <ServiceReasons id="seo-reasons" title="A clear plan for better search visibility" reasons={reasons}
        artwork={`${imageRoot}/dashboard.webp`} artworkAlt="Illustration of an SEO reporting dashboard on a laptop" />

      <ServiceToolkit id="seo-tools" title="SEO tools" description="Tools we use to audit websites and track search performance." tools={tools.map(([file, name]) => ({ name, logo: `${imageRoot}/${file}` }))} />
      <ServiceConsultation id="seo-audit" description="Tell us what you want to improve about your search visibility." href="#contact-full-name" />
      <HomeAwardsFaq questions={questions} title="SEO FAQs" />
      <ContactSection heading="h2" compact />
    </div>
  );
}
