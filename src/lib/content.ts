import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface HeroContent {
  kicker: string;
  headline: string;
  ctaText: string;
  ctaHref: string;
  image: ImageRef;
}

export interface AboutContent {
  heading: string;
  body: string;
  ctaText: string;
  ctaHref: string;
  image: ImageRef;
}

export interface GalleryItem {
  title: string;
  description: string;
  image: ImageRef;
  link: string;
}

export interface GalleryContent {
  heading: string;
  items: GalleryItem[];
}

export interface CtaContent {
  heading: string;
  body: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: ImageRef;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  heading: string;
  items: FaqItem[];
}

export interface FooterContent {
  copyright: string;
  links: NavLink[];
}

export interface SeoMetadata {
  title: string;
  description: string;
  ogImage: string;
}

export interface SiteContent {
  nav: {
    links: NavLink[];
    cta: NavLink;
  };
  hero: HeroContent;
  about: AboutContent;
  gallery: GalleryContent;
  cta: CtaContent;
  faq: FaqContent;
  footer: FooterContent;
  metadata: SeoMetadata;
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Studio", href: "#about" },
      { name: "Spaces", href: "#services" },
      { name: "Philosophy", href: "#faq" },
    ],
    cta: { name: "Inquire", href: "#contact" }
  },

  hero: {
    kicker: "QUARRY — ARCHITECTURE STUDIO",
    headline: "Monolithic spaces carved into the raw landscape",
    ctaText: "Explore Spaces",
    ctaHref: "#services",
    image: {
      src: "/images/hero.jpg",
      alt: "A dramatic modern house made of raw concrete slabs nestled on a Big Sur cliff overlooking the ocean."
    }
  },

  about: {
    heading: "Integrating structure with stone",
    body: "Led by principal architect Elena Vance, QUARRY approaches architectural design as an act of excavation. Rather than imposing foreign shapes upon a site, we uncover the space inherent in the geology. We design permanent, heavy, monolithic structures out of raw concrete, basalt, and limestone that seamlessly merge with their wild landscapes.",
    ctaText: "Studio Profile",
    ctaHref: "#services",
    image: {
      src: "/images/about.jpg",
      alt: "Principal architect Elena Vance inspecting concrete aggregates and stone samples in a sunlit raw concrete studio."
    }
  },

  gallery: {
    heading: "Selected Works",
    items: [
      {
        title: "The Basalt Retreat",
        description: "A subterranean residential sanctuary carved directly into the basalt cliffs of the Pacific Coast, featuring open-air skylights and custom stone-molded fixtures.",
        image: {
          src: "/images/gallery-01.jpg",
          alt: "A brutalist concrete retreat with sleek horizontal layers, overlooking a cliffside pool and ocean."
        },
        link: "#contact"
      },
      {
        title: "Mesa Monolith",
        description: "A high-desert residence built from pigmented rammed earth and raw concrete, designed to capture the changing shadows of the Arizona canyon landscape.",
        image: {
          src: "/images/gallery-02.jpg",
          alt: "A minimalist house built with pigmented stone and plaster walls integrated into desert canyon sands."
        },
        link: "#contact"
      },
      {
        title: "Limestone Atelier",
        description: "Our own design headquarters, showcasing exposed aggregate concrete, deep light wells, and raw travertine slabs serving as functional worktops.",
        image: {
          src: "/images/gallery-03.jpg",
          alt: "Architect Elena Vance working at her custom travertine desk inside the concrete-vaulted Quarry studio."
        },
        link: "#contact"
      }
    ]
  },

  cta: {
    heading: "Begin your excavation",
    body: "We partner with visionary clients to build structures that outlast generations. Let us discuss how to integrate your next project into the raw canvas of your landscape.",
    ctaText: "Start the Dialog",
    ctaHref: "#contact",
    backgroundImage: {
      src: "/images/cta.jpg",
      alt: "Close up detail of textured board-formed concrete catching dramatic raking sunlight."
    }
  },

  faq: {
    heading: "Philosophy & Process",
    items: [
      {
        question: "How do you select your project sites?",
        answer: "We select sites that present unique geologic, topographic, or climatic challenges. Whether it is a sheer cliffside in Big Sur or a wind-swept desert mesa, we design only for landscapes that demand permanent, site-specific structures."
      },
      {
        question: "What materials form your palette?",
        answer: "Our work relies on a strict, natural material palette: board-formed concrete, local quarried stone (limestone, basalt, travertine), raw steel, and dark structural timber. We leave materials raw and untreated, allowing them to weather and age beautifully alongside the land."
      },
      {
        question: "What is your approach to sustainability?",
        answer: "We build for longevity. By utilizing thermal mass concrete, subterranean insulation, natural light wells, and locally sourced stone, our structures are highly energy-efficient and built to endure for centuries, dramatically reducing their lifetime ecological footprint."
      }
    ]
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name}. All rights reserved.`,
    links: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" }
    ]
  },

  metadata: {
    title: `${business.name} — Monolithic Architecture Studio`,
    description: "QUARRY is a premium architecture and interior design studio specializing in carved-out stone dwellings, subterranean retreats, and rugged monolithic concrete architecture.",
    ogImage: "/opengraph-image"
  }
};
