import ContactSection from "./contact/contact-section";
import HomeAbout from "./home-about";
import HomeAwardsFaq from "./home-awards-faq";
import HomeExperience from "./home-experience";
import HomeFeatures from "./home-features";
import HomeHero from "./home-hero";
import heroStyles from "./home-hero.module.css";
import HomePartners from "./home-partners";
import HomePress from "./home-press";
import HomeProcess from "./home-process";
import HomeServiceRibbons from "./home-service-ribbons";
import HomeTeam from "./home-team";
import HomeTestimonials from "./home-testimonials";
import ServicesListing from "./services-preview/services-listing";
import { ServiceConsultation } from "./services/service-sections";
import ServiceWork, { webProjectExamples } from "./services/service-work";
import { pageMetadata, siteName } from "./site";

export const metadata = {
  ...pageMetadata(siteName, "/", "Web design, web development, SEO, digital marketing and branding."),
  title: { absolute: siteName },
};

export default function Home() {
  // Resolve preview modules synchronously for instant validation and omit them from production.
  const previews = process.env.NODE_ENV === "development" ?
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    (require("./home-previews") as typeof import("./home-previews")) : null;
  return (
    <>
      <div className={heroStyles.edge}><HomeHero /></div>
      <HomeAbout />
      <HomeTeam />
      <HomeServiceRibbons />
      <HomeFeatures />
      <HomePartners />
      {previews ? <previews.HomeServices /> : (
        <ServicesListing actionLabel="More Services" actionHref="/services" showServiceIcons={false} />
      )}
      {previews ? <previews.HomePortfolio /> : (
        <ServiceWork id="home-portfolio" headingId="portfolio-title" title="Portfolio"
          description="Explore three sample web design concepts."
          projects={webProjectExamples} />
      )}
      <HomeExperience />
      <HomeTestimonials />
      {previews ? <previews.HomePricing /> : (
        <ServiceConsultation id="home-pricing" title="Pricing"
          description="Pricing depends on the scope of your project. Tell us what you need to discuss a custom quote."
          href="#contact-full-name" />
      )}
      <HomeProcess />
      <HomeAwardsFaq />
      <ContactSection heading="h2" compact />
      <HomePress />
    </>
  );
}
