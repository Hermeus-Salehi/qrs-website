import type { ExternalLinks } from "./types";

export const siteConfig = {
  name: "Quantitative Research Society",
  shortName: "QRS",
  affiliation: "Toronto Metropolitan University",
  location: "Toronto, Canada",
  description:
    "A student-led quantitative research organization connecting rigorous methods, collaborative projects, and credible public proof of work.",
  links: {
    github: "https://github.com/Hermeus-Salehi/qrs-website",
    instagram: null,
    linkedin: null,
    discord: null,
    publicCalendar: null,
    membershipForm: null,
    email: null,
    newsletter: null,
  } satisfies ExternalLinks,
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Learn", href: "#learn" },
  { label: "Events", href: "#events" },
] as const;

