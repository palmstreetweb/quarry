// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
}

export const business: BusinessDetails = {
  name: "QUARRY",
  tagline: "Monolithic architecture carved into the raw landscape.",
  email: "studio@quarry.palmstreetweb.design",
  phone: "+1 (415) 808-7292",
  address: "800 Granite Canyon Road, Big Sur, CA 93920",
  url: "https://quarry.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/quarry.studio" },
    { name: "LinkedIn", href: "https://linkedin.com/company/quarry-architecture" },
    { name: "Pinterest", href: "https://pinterest.com/quarry_studio" },
  ]
};
