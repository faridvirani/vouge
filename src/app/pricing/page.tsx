import Image from "next/image";
import Link from "next/link";
import hero from "../about/about.module.css";
import ContactSection from "../contact/contact-section";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("Pricing", "/pricing", "Pricing at Vouge Web Design.");

export default async function PricingPage() {
  // Keep sample prices and reference gallery artwork out of production builds.
  const HomePricing = process.env.NODE_ENV === "development"
    ? (await import("../pricing-preview/home-pricing")).default
    : null;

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
      {HomePricing && <HomePricing />}
      <ContactSection heading="h2" compact />
    </>
  );
}
