import Link from "next/link";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("Site Information", "/site-information", "Vouge website contact and social information.");

export default function SiteInformationPage() {
  return (
    <div className="page-heading">
      <h1>Vouge Website Information</h1>
      <section id="privacy">
        <h2>Privacy Policy preview</h2>
        <p>The newsletter preview validates your email address in your browser. It sends and stores no email address.</p>
      </section>
      <section id="social">
        <h2>Social profiles</h2>
        <p>Social profile links are not connected yet.</p>
      </section>
      <section id="email">
        <h2>Contact email</h2>
        <p>hi@vouge.example is a sample address. For project inquiries, visit the <Link className="service-link" href="/contact">contact page</Link>.</p>
      </section>
      <Link className="service-link" href="/">Return to Vouge home</Link>
    </div>
  );
}
