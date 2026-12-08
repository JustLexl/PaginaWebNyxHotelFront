export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeaderContent {
  brandName: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroSlide {
  imageUrl: string;
  imageAlt: string;
  caption?: string;
}

export interface HeroContent {
  imageUrl: string;
  imageAlt: string;
  slides: HeroSlide[];
  videoUrl?: string;
  videoTitle: string;
  videoMeta: string;
  soundLabel: string;
  locationTag: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface ExperienceImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface ExperienceSectionContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  schedule?: string;
  highlights: string[];
  icon: string;
  layout?: 'single' | 'split-diagonal';
  images: ExperienceImage[];
}

export interface LocationConciergeContent {
  eyebrow: string;
  title: string;
  address: string;
  description: string;
  email: string;
  phone: string;
  mapEmbedUrl: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface FooterContent {
  brandName: string;
  copyrightText: string;
}

export interface LandingContent {
  header: HeaderContent;
  hero: HeroContent;
  experiences: ExperienceSectionContent[];
  location: LocationConciergeContent;
  footer: FooterContent;
  updatedAt?: string;
}
