// Company facts. Fill in a value when it is confirmed; while it is null the site shows a marked placeholder,
// and once NEXT_PUBLIC_SITE_LIVE is "true" the line is left out instead.
type Fact = string | null;

export const site = {
  name: "TechNova Consulting Services",
  url: "https://technovaconsultingservices.com",
  live: process.env.NEXT_PUBLIC_SITE_LIVE === "true",
  email: "info@technovaconsultingservices.com" as Fact, // public business email
  phone: null as Fact, // for example "+1 212 555 0100"
  address: null as Fact, // business mailing address
  legalName: "TechNova Consulting Services LLC" as Fact, // registered company name, for the privacy page
  founded: null as Fact,
  headquarters: null as Fact,
  leadership: null as Fact,
  linkedin: null as Fact, // full https:// address
  equalOpportunity: null as Fact, // approved equal opportunity statement
  resumeRetention: "12 months" as Fact, // chosen 2026-12-28; change here if the expert check says otherwise
  privacyDate: "December 29, 2026" as Fact, // shown on the privacy page as "Last updated"
};

// Real quotes only, with written permission. Example: { quote: "…", name: "…", role: "…, …" }
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export const links = {
  hire: "/contact?for=business#inquiry",
  talk: "/contact?for=business&service=not-sure#inquiry",
  resume: "/careers#apply",
  jobs: "/careers#opportunities",
};
