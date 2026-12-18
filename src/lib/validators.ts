import type {
  AvailabilityStatus,
  BlogCategory,
  CitySlug,
  Division,
  PublishStatus,
} from '../types/modeling';

export const VALID_CITY_SLUGS: readonly CitySlug[] = [
  'noida',
  'delhi',
  'gurgaon',
  'mumbai',
  'hyderabad',
  'bengaluru',
  'gujarat',
  'kolkata',
];

export const VALID_DIVISIONS: readonly Division[] = [
  'Editorial',
  'Runway',
  'Commercial',
  'Bridal & Couture',
  'Digital Talent',
];

export const VALID_AVAILABILITIES: readonly AvailabilityStatus[] = [
  'Available',
  'On Assignment',
  'By Request',
];

export const VALID_BLOG_CATEGORIES: readonly BlogCategory[] = [
  'Runway Notes',
  'Casting Guide',
  'Regional Spotlight',
  'Editorial Behind the Scenes',
];

export const VALID_STATUSES: readonly PublishStatus[] = ['published', 'draft'];

export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const SLUG_PATTERN = /^[a-z0-9-]+$/;

export function toSlug(input: string, maxLen = 96): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen);
  return cleaned.length >= 2 ? cleaned : `entry-${Date.now().toString(36)}`;
}

export function generateDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`.slice(0, 128);
}

export interface ModelInput {
  fullName: string;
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
}

export function validateModelInput(input: ModelInput): string | null {
  const name = input.fullName.trim();
  if (name.length < 2 || name.length > 80) return 'Full name must be between 2 and 80 characters.';
  if (!VALID_CITY_SLUGS.includes(input.citySlug)) return 'Please select a valid city or state.';
  if (!VALID_DIVISIONS.includes(input.division)) return 'Please select a valid modeling division.';
  const img = input.imageUrl.trim();
  if (img.length < 5 || img.length > 150000) return 'Please provide an image URL or upload an image (max 150 KB).';
  if (!Number.isInteger(input.heightCm) || input.heightCm < 130 || input.heightCm > 220) {
    return 'Height must be a whole number between 130 cm and 220 cm.';
  }
  if (input.measurements.trim().length < 3 || input.measurements.trim().length > 60) {
    return 'Measurements must be 3 to 60 characters (e.g. 32-24-35).';
  }
  if (input.shoeSize.trim().length < 2 || input.shoeSize.trim().length > 20) {
    return 'Shoe size must be 2 to 20 characters.';
  }
  if (input.hairColor.trim().length < 2 || input.hairColor.trim().length > 30) {
    return 'Hair color must be 2 to 30 characters.';
  }
  if (input.eyeColor.trim().length < 2 || input.eyeColor.trim().length > 30) {
    return 'Eye color must be 2 to 30 characters.';
  }
  if (input.bioDetails.trim().length < 10 || input.bioDetails.trim().length > 1200) {
    return 'Details / bio must be between 10 and 1200 characters.';
  }
  if (input.studioAddress.trim().length < 5 || input.studioAddress.trim().length > 240) {
    return 'Studio / representation address must be between 5 and 240 characters.';
  }
  return null;
}

export interface BlogInput {
  title: string;
  category: BlogCategory;
  citySlug: CitySlug | 'all';
  coverImageUrl: string;
  excerpt: string;
  content: string;
  authorName: string;
  readMinutes: number;
  status: PublishStatus;
}

export function validateBlogInput(input: BlogInput): string | null {
  if (input.title.trim().length < 4 || input.title.trim().length > 140) {
    return 'Headline must be between 4 and 140 characters.';
  }
  if (!VALID_BLOG_CATEGORIES.includes(input.category)) {
    return 'Please select a valid article category.';
  }
  if (input.citySlug !== 'all' && !VALID_CITY_SLUGS.includes(input.citySlug)) {
    return 'Please select a valid region tag.';
  }
  if (input.coverImageUrl.trim().length < 5 || input.coverImageUrl.trim().length > 150000) {
    return 'Cover image must be provided and under 150 KB.';
  }
  if (input.excerpt.trim().length < 10 || input.excerpt.trim().length > 320) {
    return 'Excerpt must be between 10 and 320 characters.';
  }
  if (input.content.trim().length < 20 || input.content.trim().length > 8000) {
    return 'Article body must be between 20 and 8000 characters.';
  }
  if (input.authorName.trim().length < 2 || input.authorName.trim().length > 80) {
    return 'Author name must be between 2 and 80 characters.';
  }
  if (!Number.isInteger(input.readMinutes) || input.readMinutes < 1 || input.readMinutes > 60) {
    return 'Read time must be between 1 and 60 minutes.';
  }
  return null;
}

export async function compressImageToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Selected file must be an image (JPG, PNG, or WebP).');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode selected image.'));
      el.src = objectUrl;
    });

    const maxDim = 680;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas image processing unavailable.');
    ctx.drawImage(img, 0, 0, width, height);

    let quality = 0.78;
    let dataUrl = canvas.toDataURL('image/webp', quality);
    while (dataUrl.length > 135000 && quality > 0.35) {
      quality -= 0.1;
      dataUrl = canvas.toDataURL('image/webp', quality);
    }
    if (dataUrl.length > 145000) {
      throw new Error('Image remains too large after compression. Please choose a smaller photo or paste an HTTPS URL.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export interface FeedbackInput {
  reviewerName: string;
  roleOrCompany: string;
  citySlug: CitySlug | 'all';
  division: Division;
  rating: number;
  campaignTitle: string;
  comment: string;
  status: PublishStatus;
}

export function validateFeedbackInput(input: FeedbackInput): string | null {
  if (input.reviewerName.trim().length < 2 || input.reviewerName.trim().length > 80) {
    return 'Your name must be between 2 and 80 characters.';
  }
  if (input.roleOrCompany.trim().length < 2 || input.roleOrCompany.trim().length > 100) {
    return 'Role or brand name must be between 2 and 100 characters.';
  }
  if (input.citySlug !== 'all' && !VALID_CITY_SLUGS.includes(input.citySlug)) {
    return 'Please select a valid city hub.';
  }
  if (!VALID_DIVISIONS.includes(input.division)) {
    return 'Please select a valid modeling division.';
  }
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    return 'Rating must be between 1 and 5 stars.';
  }
  if (input.campaignTitle.trim().length < 2 || input.campaignTitle.trim().length > 100) {
    return 'Campaign or booking reference must be between 2 and 100 characters.';
  }
  if (input.comment.trim().length < 12 || input.comment.trim().length > 600) {
    return 'Feedback message must be between 12 and 600 characters.';
  }
  if (!VALID_STATUSES.includes(input.status)) {
    return 'Invalid publication status.';
  }
  return null;
}

export function validateSiteConfig(config: import('../types/modeling').SiteConfig): string | null {
  if (!config.header.brandName.trim()) return 'Header brand name cannot be empty.';
  if (!config.hero.titlePrefix.trim()) return 'Hero title cannot be empty.';
  if (config.hero.backgroundImageUrl.length > 150000) return 'Hero background image exceeds 150 KB.';
  if (config.header.logoImageUrl.length > 150000) return 'Header logo image exceeds 150 KB.';
  if (config.spotlight.overrideImageUrl.length > 150000) return 'Spotlight image exceeds 150 KB.';
  if (config.customArticle.coverImageUrl.length > 150000) return 'Custom article image exceeds 150 KB.';
  if (!config.footer.hqAddress.trim()) return 'Footer HQ address cannot be empty.';
  if (config.faq.items.length === 0 || config.faq.items.length > 12) {
    return 'FAQ section must contain between 1 and 12 items.';
  }
  return null;
}

