import Image from "next/image";
import Link from "next/link";
import hero from "../about/about.module.css";
import ContactSection from "../contact/contact-section";
import { ServiceConsultation } from "../services/service-sections";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("Pricing", "/pricing", "Pricing at Vouge Web Design.");

export default function PricingPage() {
  return (
    <>
      <section className={hero.hero} aria-labelledby="pricing-page-heading">
        <div className={hero.portrait}>
          <Image src="/vouge-hero-portrait.webp" alt="" fill preload unoptimized />
        </div>
        <div className={hero.heading}>
          <h1 id="pricing-page-heading">Pricing</h1>
          <nav className={hero.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Pricing</span>
          </nav>
        </div>
      </section>
      <ServiceConsultation id="pricing-quote" title="Custom project pricing"
        description="Pricing depends on the scope of your project. Tell us what you need to discuss a custom quote."
        href="#contact-full-name" />
      <ContactSection heading="h2" compact />
    </>
  );
}
