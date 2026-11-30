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
      {previews && <previews.HomeServices />}
      {previews && <previews.HomePortfolio />}
      <HomeExperience />
      <HomeTestimonials />
      {previews && <previews.HomePricing />}
      <HomeProcess />
      <HomeAwardsFaq />
      <ContactSection heading="h2" compact />
      <HomePress />
    </>
  );
}
