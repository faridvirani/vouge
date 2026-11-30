import Image from "next/image";
import styles from "./home-pricing.module.css";
import previewOne from "./preview-1.webp";
import previewTwo from "./preview-2.webp";
import previewThree from "./preview-3.webp";

const plans = [
  {
    name: "Starter",
    description: "A starting point for a new brand or website.",
    price: "$1,500",
    features: ["Project kickoff", "Visual direction", "Landing page concept", "Social media templates", "Design review", "Asset handoff"],
  },
  {
    name: "Growth",
    description: "For teams ready to build on their visual identity.",
    price: "$1,900",
    features: ["Project kickoff", "Website and interface concepts", "Campaign visuals", "Motion concepts", "Design review", "Asset handoff"],
  },
  {
    name: "Premium",
    description: "For projects that span brand, web and motion.",
    price: "$2,900",
    features: ["Creative strategy session", "Brand identity concepts", "Website design concepts", "Illustration direction", "Motion concepts", "Design review", "Asset handoff"],
  },
];

export default function HomePricing() {
  return (
    <section id="home-pricing" className={styles.section} aria-labelledby="home-pricing-title">
      <header className={styles.intro}>
        <p className={styles.label}><span aria-hidden="true">{"{"}<b>●</b>{"}"}</span> Pricing</p>
        <h2 id="home-pricing-title">Pricing Plans.</h2>
        <p>Explore three example design plans. Prices and features are examples only.</p>
      </header>
      <div className={styles.layout}>
        <div className={styles.gallery} aria-hidden="true">
          <div className={styles.window}>
            <div className={styles.track} data-pricing-track>
              {[previewThree, previewOne, previewTwo, previewThree].map((preview, index) => (
                <Image key={index} src={preview} alt="" sizes="(min-width: 900px) 34vw, 90vw" />
              ))}
            </div>
          </div>
        </div>
        <div className={styles.plans}>
          {plans.map(({ name, description, price, features }) => (
            <article className={styles.card} key={name}>
              <h3>{name} Plan</h3>
              <p>{description}</p>
              <p className={styles.price}><strong>{price}</strong><span> / session</span></p>
              <ul className={styles.features} role="list">
                {features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <a className={styles.cta} href="#contact-heading" aria-label={`Get started with the ${name} Plan`}>
                Get started
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
