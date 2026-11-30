import type { Metadata } from "next";

export const siteName = "Vouge Web Design";
export const logoPath = "/vouge-logo.png";

export const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  { id: "web-design", label: "Web Design" },
  { id: "web-development", label: "Web Development" },
  { id: "seo", label: "SEO" },
  { id: "digital-marketing", label: "Digital Marketing" },
  { id: "branding", label: "Branding" },
] as const;

export const socialProfiles = ["Facebook", "Instagram", "X", "LinkedIn"].map(label => ({
  href: "/site-information#social",
  label,
}));

export function pageMetadata(title: string, path: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { siteName, type: "website", title, description, url: path },
  };
}
