export type CitySlug =
  | 'noida'
  | 'delhi'
  | 'gurgaon'
  | 'mumbai'
  | 'hyderabad'
  | 'bengaluru'
  | 'gujarat'
  | 'kolkata';

export type Division =
  | 'Editorial'
  | 'Runway'
  | 'Commercial'
  | 'Bridal & Couture'
  | 'Digital Talent';

export type AvailabilityStatus = 'Available' | 'On Assignment' | 'By Request';

export type PublishStatus = 'published' | 'draft';

export type BlogCategory =
  | 'Runway Notes'
  | 'Casting Guide'
  | 'Regional Spotlight'
  | 'Editorial Behind the Scenes';

export interface ModelProfile {
  id: string;
  fullName: string;
  slug: string;
  citySlug: CitySlug;
  cityLabel: string;
  division: Division;
  imageUrl: string;
  heightCm: number;
  measurements: string;
  shoeSize: string;
  hairColor: string;
  eyeColor: string;
  bioDetails: string;
  studioAddress: string;
  availability: AvailabilityStatus;
  status: PublishStatus;
  featured: boolean;
  authorId: string;
  createdAt?: string;
  updatedAt?: string;
  source?: 'firestore' | 'starter';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  citySlug: CitySlug | 'all';
  coverImageUrl: string;
  excerpt: string;
  content: string;
  authorName: string;
  readMinutes: number;
  status: PublishStatus;
  authorId: string;
  createdAt?: string;
  updatedAt?: string;
  source?: 'firestore' | 'starter';
}

export interface LocationOffice {
  slug: CitySlug;
  cityName: string;
  altLabel?: string;
  stateName: string;
  regionTag: string;
  studioAddress: string;
  castingHours: string;
  coordinatorName: string;
  overview: string;
  specialties: string[];
  status: 'published';
  updatedBy?: string;
  updatedAt?: string;
}

export interface SiteHeaderConfig {
  brandName: string;
  logoImageUrl: string;
  navRosterLabel: string;
  navCitiesLabel: string;
  navBlogLabel: string;
  ctaLabel: string;
}

export interface SiteHeroConfig {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  backgroundImageUrl: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  highlights: string[];
}

export interface SiteSpotlightConfig {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  paragraph1: string;
  paragraph2: string;
  overrideImageUrl: string;
  card1Value: string;
  card1Label: string;
  card2Value: string;
  card2Label: string;
  deskHoursLabel: string;
  contactButtonLabel: string;
}

export interface SiteSectionHeadingsConfig {
  portfolioEyebrow: string;
  portfolioTitlePrefix: string;
  portfolioTitleHighlight: string;
  portfolioTitleSuffix: string;
  portfolioSubtitle: string;
  listingsEyebrow: string;
  listingsTitleHighlight: string;
  listingsTitleSuffix: string;
  listingsSubtitle: string;
  citiesEyebrow: string;
  citiesTitle: string;
  blogEyebrow: string;
  blogTitle: string;
}

export interface SiteProofStat {
  value: string;
  label: string;
}

export interface SiteCustomArticleConfig {
  enabled: boolean;
  eyebrow: string;
  title: string;
  authorName: string;
  coverImageUrl: string;
  excerpt: string;
  body: string;
}

export interface SiteTrustItem {
  eyebrow: string;
  title: string;
  description: string;
}

export interface SiteTrustConfig {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  items: SiteTrustItem[];
}

export interface SiteFaqItem {
  question: string;
  answer: string;
}

export interface SiteFaqConfig {
  agencyLabel: string;
  helpTitle: string;
  helpDescription: string;
  locationLine: string;
  supportHours: string;
  contactButtonLabel: string;
  eyebrow: string;
  heading: string;
  items: SiteFaqItem[];
}

export interface SiteCtaBannerConfig {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  primaryButtonLabel: string;
  secondaryButtonLabel: string;
  bottomTagline: string;
}

export interface SiteFooterConfig {
  preFooterEyebrow: string;
  preFooterHeading: string;
  preFooterDescription: string;
  preFooterCallLabel: string;
  preFooterBriefLabel: string;
  trustStrip: string[];
  brandNamePrefix: string;
  brandNameAccent: string;
  brandSubtitle: string;
  brandDescription: string;
  hqAddress: string;
  contactDeskLabel: string;
  copyrightText: string;
  regionsSummary: string;
}

export interface ClientFeedback {
  id: string;
  reviewerName: string;
  roleOrCompany: string;
  citySlug: CitySlug | 'all';
  division: Division;
  rating: number;
  campaignTitle: string;
  comment: string;
  status: PublishStatus;
  authorId: string;
  createdAt?: string;
  updatedAt?: string;
  source?: 'firestore' | 'starter';
}

export interface SiteConfig {
  header: SiteHeaderConfig;
  hero: SiteHeroConfig;
  spotlight: SiteSpotlightConfig;
  sections: SiteSectionHeadingsConfig;
  proofStats: SiteProofStat[];
  customArticle: SiteCustomArticleConfig;
  trust: SiteTrustConfig;
  faq: SiteFaqConfig;
  ctaBanner: SiteCtaBannerConfig;
  footer: SiteFooterConfig;
  status: 'published';
  updatedBy?: string;
  updatedAt?: string;
}

