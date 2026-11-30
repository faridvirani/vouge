import ServicesListing from "./services-listing";
import intro from "./s1-img-1.webp";
import webIcon from "./s1-logo-1.webp";
import marketingIcon from "./s1-logo-2.webp";
import appIcon from "./s1-logo-3.webp";
import brandIcon from "./s1-logo-4.webp";
import webPhoto from "./s1-card-img-1.webp";
import marketingPhoto from "./s1-card-img-2.webp";
import appPhoto from "./s1-card-img-3.webp";
import brandPhoto from "./s1-card-img-4.webp";

const previewServices = [
  {
    title: "Web Design & Development",
    href: "/services/web-design",
    tags: ["Responsive Design", "Interaction Design", "SEO Optimization", "CMS Integration"],
    icon: webIcon,
    photo: webPhoto,
  },
  {
    title: "Digital Marketing",
    href: "/services/digital-marketing",
    tags: ["Interaction Design", "Market Research", "SEO", "Brand Promotion"],
    icon: marketingIcon,
    photo: marketingPhoto,
  },
  {
    title: "App Design Support",
    href: "/services",
    tags: ["App Design", "App Development", "Enterprise App Solutions", "Android"],
    icon: appIcon,
    photo: appPhoto,
  },
  {
    title: "Branding",
    href: "/services/branding",
    tags: ["Logo Design", "Brand Strategy", "Visual Identity", "CMS Integration"],
    icon: brandIcon,
    photo: brandPhoto,
  },
];

export default function HomeServices({ standalone = false }: { standalone?: boolean }) {
  if (standalone) {
    return <ServicesListing intro={intro} actionLabel="How We Work" actionHref="#services-process" />;
  }

  return <ServicesListing preview={{ intro, cards: previewServices }} />;
}
