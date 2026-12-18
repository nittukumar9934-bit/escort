import type {
  BlogPost,
  CitySlug,
  ClientFeedback,
  LocationOffice,
  ModelProfile,
  SiteConfig,
} from '../types/modeling';

import heroRunwayImg from '../assets/showcase/showcase_hero.jpg';
import backstageBlogImg from '../assets/showcase/showcase_backstage.jpg';
import mumbaiPortraitImg from '../assets/showcase/model_mumbai_tara.jpg';
import delhiPortraitImg from '../assets/showcase/model_delhi_aarohi.jpg';
import bengaluruPortraitImg from '../assets/showcase/model_bengaluru_diya.jpg';
import kolkataPortraitImg from '../assets/showcase/model_kolkata_ishani.jpg';
import noidaCasualPortraitImg from '../assets/showcase/model_noida_aanya.jpg';
import noidaMirrorPortraitImg from '../assets/showcase/model_noida_dipti.jpg';
import hyderabadSareePortraitImg from '../assets/showcase/model_hyderabad_niharika.jpg';
import gurgaonClosePortraitImg from '../assets/showcase/model_gurgaon_myra.jpg';
import gujaratSunsetPortraitImg from '../assets/showcase/model_gujarat_zoya.jpg';
import mumbaiEveningPortraitImg from '../assets/showcase/model_mumbai_rhea.jpg';
import bengaluruOutdoorPortraitImg from '../assets/showcase/model_bengaluru_sanaaya.jpg';
import delhiCafePortraitImg from '../assets/showcase/model_delhi_kiara.jpg';
import gurgaonBrickPortraitImg from '../assets/showcase/model_gurgaon_naina.jpg';

export const STUDIO_MEDIA_ASSETS = {
  heroRunway: heroRunwayImg,
  mumbaiPortrait: mumbaiPortraitImg,
  delhiPortrait: delhiPortraitImg,
  bengaluruPortrait: bengaluruPortraitImg,
  kolkataPortrait: kolkataPortraitImg,
  backstageBlog: backstageBlogImg,
  noidaCasualPortrait: noidaCasualPortraitImg,
  noidaMirrorPortrait: noidaMirrorPortraitImg,
  hyderabadSareePortrait: hyderabadSareePortraitImg,
  gurgaonClosePortrait: gurgaonClosePortraitImg,
  gujaratSunsetPortrait: gujaratSunsetPortraitImg,
  mumbaiEveningPortrait: mumbaiEveningPortraitImg,
  bengaluruOutdoorPortrait: bengaluruOutdoorPortraitImg,
  delhiCafePortrait: delhiCafePortraitImg,
  gurgaonBrickPortrait: gurgaonBrickPortraitImg,
} as const;

export const STUDIO_PRESET_IMAGES = [
  { label: 'Natural Studio Portrait — Noida', url: STUDIO_MEDIA_ASSETS.noidaCasualPortrait },
  { label: 'Ivory Top Mirror Polaroid — Noida', url: STUDIO_MEDIA_ASSETS.noidaMirrorPortrait },
  { label: 'Plum Couture Mini — Delhi Runway', url: STUDIO_MEDIA_ASSETS.delhiPortrait },
  { label: 'Editorial Studio Fit — Mumbai', url: STUDIO_MEDIA_ASSETS.mumbaiPortrait },
  { label: 'Crimson Dress — Bengaluru Commercial', url: STUDIO_MEDIA_ASSETS.bengaluruPortrait },
  { label: 'Pastel Lounge Shoot — Kolkata', url: STUDIO_MEDIA_ASSETS.kolkataPortrait },
  { label: 'Heritage Saree — Hyderabad Bridal', url: STUDIO_MEDIA_ASSETS.hyderabadSareePortrait },
  { label: 'Monochrome Headshot — Gurugram', url: STUDIO_MEDIA_ASSETS.gurgaonClosePortrait },
  { label: 'Sunset Rooftop Mirrorwork — Gujarat', url: STUDIO_MEDIA_ASSETS.gujaratSunsetPortrait },
  { label: 'Burgundy Evening Look — Mumbai', url: STUDIO_MEDIA_ASSETS.mumbaiEveningPortrait },
  { label: 'Outdoor Gate Shoot — Bengaluru', url: STUDIO_MEDIA_ASSETS.bengaluruOutdoorPortrait },
  { label: 'Cafe Lifestyle Lookbook — Delhi', url: STUDIO_MEDIA_ASSETS.delhiCafePortrait },
  { label: 'Casual Street Portrait — Gurugram', url: STUDIO_MEDIA_ASSETS.gurgaonBrickPortrait },
  { label: 'Studio Black Activewear — Hero Showcase', url: STUDIO_MEDIA_ASSETS.heroRunway },
  { label: 'Daylight Casual Polaroid — Backstage', url: STUDIO_MEDIA_ASSETS.backstageBlog },
];

export const REGIONAL_LOCATIONS: LocationOffice[] = [
  {
    slug: 'noida',
    cityName: 'Noida',
    stateName: 'Uttar Pradesh',
    regionTag: 'NCR Studio Corridor',
    studioAddress: 'Studio 14, Film City Sector 16A, Noida, Uttar Pradesh 201301',
    castingHours: 'Mon – Sat · 10:30 AM – 6:30 PM',
    coordinatorName: 'Rhea Malhotra',
    overview:
      'Commercial television campaigns, D2C e-commerce lookbooks, and Film City production castings serving brands across Noida and Greater Noida.',
    specialties: ['Commercial Campaigns', 'D2C Lookbooks', 'Broadcast Print'],
    status: 'published',
  },
  {
    slug: 'delhi',
    cityName: 'Delhi',
    stateName: 'NCT of Delhi',
    regionTag: 'Northern Couture Capital',
    studioAddress: 'Suite 302, One Style Mile Courtyard, Mehrauli, New Delhi 110030',
    castingHours: 'Mon – Sat · 11:00 AM – 7:00 PM',
    coordinatorName: 'Vikramaditya Sen',
    overview:
      'Flagship runway division, luxury bridal couture presentations, and heritage fashion week representation in South Delhi.',
    specialties: ['Runway', 'Bridal & Couture', 'Magazine Editorials'],
    status: 'published',
  },
  {
    slug: 'gurgaon',
    cityName: 'Gurgaon (Gurugram)',
    altLabel: 'Gurugram',
    stateName: 'Haryana',
    regionTag: 'Corporate & Lifestyle Hub',
    studioAddress: 'Level 4, Two Horizon Center, Golf Course Road, Sector 43, Gurugram, Haryana 122002',
    castingHours: 'Tue – Sat · 10:30 AM – 6:30 PM',
    coordinatorName: 'Ananya Chawla',
    overview:
      'Contemporary luxury lifestyle shoots, architectural campaigns, and international brand launches centered around Gurugram and Cyber City.',
    specialties: ['Luxury Lifestyle', 'Digital Talent', 'Corporate Campaigns'],
    status: 'published',
  },
  {
    slug: 'mumbai',
    cityName: 'Mumbai',
    stateName: 'Maharashtra',
    regionTag: 'Western Flagship Board',
    studioAddress: '4th Floor, Heritage Loft, 14th Road, Bandra West, Mumbai, Maharashtra 400050',
    castingHours: 'Mon – Sat · 10:00 AM – 7:30 PM',
    coordinatorName: 'Kabir Deshmukh',
    overview:
      'India’s premier editorial, beauty, and global campaign headquarters connecting top-board models with Bandra and Lower Parel studios.',
    specialties: ['Editorial', 'Beauty & Skincare', 'National TVC'],
    status: 'published',
  },
  {
    slug: 'hyderabad',
    cityName: 'Hyderabad',
    stateName: 'Telangana',
    regionTag: 'Deccan Bridal & Cinema',
    studioAddress: 'Plot 88, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    castingHours: 'Mon – Sat · 10:30 AM – 6:30 PM',
    coordinatorName: 'Meera Reddy',
    overview:
      'Fine jewellery campaigns, heritage bridal couture, and regional brand storytelling based in Jubilee Hills and Banjara Hills.',
    specialties: ['Fine Jewellery', 'Bridal & Couture', 'Editorial'],
    status: 'published',
  },
  {
    slug: 'bengaluru',
    cityName: 'Bengaluru',
    altLabel: 'Bangluru',
    stateName: 'Karnataka',
    regionTag: 'Contemporary & Tech-Forward',
    studioAddress: 'Studio 9, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    castingHours: 'Tue – Sat · 11:00 AM – 6:30 PM',
    coordinatorName: 'Nandini Rao',
    overview:
      'Minimalist contemporary fashion, sustainable craft labels, and clean commercial aesthetics across Bengaluru (Bangluru).',
    specialties: ['Contemporary Fashion', 'Commercial', 'Digital Talent'],
    status: 'published',
  },
  {
    slug: 'gujarat',
    cityName: 'Gujarat',
    altLabel: 'Ahmedabad & Surat',
    stateName: 'Gujarat',
    regionTag: 'Textile & Bridal Powerhouse',
    studioAddress: '402 Mondeal Retail Park, Sindhu Bhavan Road, Bodakdev, Ahmedabad, Gujarat 380054',
    castingHours: 'Mon – Sat · 10:30 AM – 6:30 PM',
    coordinatorName: 'Devanshi Patel',
    overview:
      'Dedicated textile cataloguing, ethnic heritage couture, and national e-commerce lookbooks spanning Ahmedabad, Surat, and Vadodara.',
    specialties: ['Textile Lookbooks', 'Bridal & Couture', 'Ethnic Catalogues'],
    status: 'published',
  },
  {
    slug: 'kolkata',
    cityName: 'Kolkata',
    stateName: 'West Bengal',
    regionTag: 'Handloom & Art Editorial',
    studioAddress: '18B Ballygunge Park Road, Near Quest Loft, Kolkata, West Bengal 700019',
    castingHours: 'Tue – Sat · 11:00 AM – 6:30 PM',
    coordinatorName: 'Sohini Chatterjee',
    overview:
      'Art-house editorial portfolios, Bengal handloom textile houses, and literary fashion spreads rooted in Kolkata.',
    specialties: ['Handloom Editorial', 'Art Direction', 'Runway'],
    status: 'published',
  },
];

export const LOCATION_MAP: Record<CitySlug, LocationOffice> = REGIONAL_LOCATIONS.reduce(
  (acc, loc) => {
    acc[loc.slug] = loc;
    return acc;
  },
  {} as Record<CitySlug, LocationOffice>
);

export const STARTER_MODELS: ModelProfile[] = [
  {
    id: 'starter-noida-aanya',
    fullName: 'Aanya Kapoor',
    slug: 'aanya-kapoor',
    citySlug: 'noida',
    cityLabel: 'Noida',
    division: 'Commercial',
    imageUrl: STUDIO_MEDIA_ASSETS.noidaCasualPortrait,
    heightCm: 174,
    measurements: '32-24-35',
    shoeSize: 'UK 6',
    hairColor: 'Espresso Brown',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Lead commercial print and D2C casualwear model based out of Noida Film City. Featured in 18 national seasonal lookbooks and digital fashion campaigns.',
    studioAddress: 'Studio 14, Film City Sector 16A, Noida, Uttar Pradesh 201301',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-noida-dipti',
    fullName: 'Dipti Sharma',
    slug: 'dipti-sharma',
    citySlug: 'noida',
    cityLabel: 'Noida',
    division: 'Editorial',
    imageUrl: STUDIO_MEDIA_ASSETS.noidaMirrorPortrait,
    heightCm: 175,
    measurements: '32-24-34',
    shoeSize: 'UK 6',
    hairColor: 'Dark Brown',
    eyeColor: 'Hazel Brown',
    bioDetails:
      'Commercial and editorial fashion model based in Noida Extension. Specializing in contemporary denim, resortwear, catalog shoots, and digital brand campaigns with 3+ years of studio experience.',
    studioAddress: 'Sector 16B Studio Hub, Noida Extension, Greater Noida West, UP 201306',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-delhi-aarohi',
    fullName: 'Aarohi Rathore',
    slug: 'aarohi-rathore',
    citySlug: 'delhi',
    cityLabel: 'Delhi',
    division: 'Runway',
    imageUrl: STUDIO_MEDIA_ASSETS.delhiPortrait,
    heightCm: 178,
    measurements: '33-24-35',
    shoeSize: 'UK 6.5',
    hairColor: 'Jet Black',
    eyeColor: 'Dark Hazel',
    bioDetails:
      'Mainboard runway and eveningwear model walking New Delhi couture showcases and South Delhi designer lookbooks. Known for expressive studio poise and contemporary silhouettes.',
    studioAddress: 'Suite 302, One Style Mile Courtyard, Mehrauli, New Delhi 110030',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-gurgaon-myra',
    fullName: 'Myra Khanna',
    slug: 'myra-khanna',
    citySlug: 'gurgaon',
    cityLabel: 'Gurgaon (Gurugram)',
    division: 'Editorial',
    imageUrl: STUDIO_MEDIA_ASSETS.gurgaonClosePortrait,
    heightCm: 177,
    measurements: '33-24-35',
    shoeSize: 'UK 6.5',
    hairColor: 'Chestnut',
    eyeColor: 'Amber Brown',
    bioDetails:
      'Beauty close-up and luxury lifestyle specialist representing Gurugram flagship campaigns. Frequent collaborator with contemporary skincare and jewellery ateliers.',
    studioAddress: 'Level 4, Two Horizon Center, Golf Course Road, Gurugram, Haryana 122002',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-mumbai-tara',
    fullName: 'Tara Deshpande',
    slug: 'tara-deshpande',
    citySlug: 'mumbai',
    cityLabel: 'Mumbai',
    division: 'Editorial',
    imageUrl: STUDIO_MEDIA_ASSETS.mumbaiPortrait,
    heightCm: 178,
    measurements: '32-23-34',
    shoeSize: 'UK 6',
    hairColor: 'Dark Brown',
    eyeColor: 'Deep Brown',
    bioDetails:
      'Bandra-based editorial and streetwear lead represented across Mumbai lookbooks, studio test shoots, and national youth fashion campaigns.',
    studioAddress: '4th Floor, Heritage Loft, 14th Road, Bandra West, Mumbai 400050',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-hyderabad-kavya',
    fullName: 'Niharika Varma',
    slug: 'niharika-varma',
    citySlug: 'hyderabad',
    cityLabel: 'Hyderabad',
    division: 'Bridal & Couture',
    imageUrl: STUDIO_MEDIA_ASSETS.hyderabadSareePortrait,
    heightCm: 175,
    measurements: '33-25-36',
    shoeSize: 'UK 6',
    hairColor: 'Natural Black',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Fine jewellery and heritage saree couture talent working out of Jubilee Hills. Known for radiant studio expression and heirloom bridal campaigns.',
    studioAddress: 'Plot 88, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    availability: 'By Request',
    status: 'published',
    featured: false,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-bengaluru-diya',
    fullName: 'Diya Menon',
    slug: 'diya-menon',
    citySlug: 'bengaluru',
    cityLabel: 'Bengaluru',
    division: 'Commercial',
    imageUrl: STUDIO_MEDIA_ASSETS.bengaluruPortrait,
    heightCm: 176,
    measurements: '32-24-35',
    shoeSize: 'UK 6.5',
    hairColor: 'Soft Black',
    eyeColor: 'Espresso',
    bioDetails:
      'Contemporary fashion and eveningwear commercial model in Indiranagar, Bengaluru. Regular face for festive dress collections and clean beauty labels.',
    studioAddress: 'Studio 9, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-gujarat-priya',
    fullName: 'Zoya Mehta',
    slug: 'zoya-mehta',
    citySlug: 'gujarat',
    cityLabel: 'Gujarat',
    division: 'Bridal & Couture',
    imageUrl: STUDIO_MEDIA_ASSETS.gujaratSunsetPortrait,
    heightCm: 173,
    measurements: '33-25-35',
    shoeSize: 'UK 5.5',
    hairColor: 'Dark Chestnut',
    eyeColor: 'Warm Brown',
    bioDetails:
      'Leading textile heritage and embroidered couture model across Ahmedabad and Surat fashion houses, specializing in artisanal mirrorwork and festive silhouettes.',
    studioAddress: '402 Mondeal Retail Park, Sindhu Bhavan Road, Ahmedabad, Gujarat 380054',
    availability: 'Available',
    status: 'published',
    featured: false,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-kolkata-ishani',
    fullName: 'Ishani Bose',
    slug: 'ishani-bose',
    citySlug: 'kolkata',
    cityLabel: 'Kolkata',
    division: 'Editorial',
    imageUrl: STUDIO_MEDIA_ASSETS.kolkataPortrait,
    heightCm: 177,
    measurements: '32-24-35',
    shoeSize: 'UK 6',
    hairColor: 'Charcoal Black',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Editorial art-house and contemporary loungewear model based in Ballygunge, Kolkata. Celebrated for natural daylight studio shoots and lifestyle spreads.',
    studioAddress: '18B Ballygunge Park Road, Kolkata, West Bengal 700019',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-mumbai-rhea',
    fullName: 'Rhea Sengupta',
    slug: 'rhea-sengupta',
    citySlug: 'mumbai',
    cityLabel: 'Mumbai',
    division: 'Digital Talent',
    imageUrl: STUDIO_MEDIA_ASSETS.mumbaiEveningPortrait,
    heightCm: 172,
    measurements: '33-24-35',
    shoeSize: 'UK 6',
    hairColor: 'Dark Brown',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Partywear, cosmetic brand, and digital campaign talent in Mumbai. Regularly booked for cocktail fashion reels, studio lookbooks, and youth lifestyle launches.',
    studioAddress: '4th Floor, Heritage Loft, 14th Road, Bandra West, Mumbai 400050',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-bengaluru-sanaaya',
    fullName: 'Sanaaya Verma',
    slug: 'sanaaya-verma',
    citySlug: 'bengaluru',
    cityLabel: 'Bengaluru',
    division: 'Editorial',
    imageUrl: STUDIO_MEDIA_ASSETS.bengaluruOutdoorPortrait,
    heightCm: 175,
    measurements: '32-24-34',
    shoeSize: 'UK 6',
    hairColor: 'Natural Black',
    eyeColor: 'Brown',
    bioDetails:
      'Outdoor architectural and knitwear lookbook model in Bengaluru. Trusted by accessory, handbag, and resort-casual labels for sunlit location shoots.',
    studioAddress: 'Studio 9, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
    availability: 'Available',
    status: 'published',
    featured: false,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-delhi-kiara',
    fullName: 'Kiara Oberoi',
    slug: 'kiara-oberoi',
    citySlug: 'delhi',
    cityLabel: 'Delhi',
    division: 'Commercial',
    imageUrl: STUDIO_MEDIA_ASSETS.delhiCafePortrait,
    heightCm: 174,
    measurements: '32-25-35',
    shoeSize: 'UK 6',
    hairColor: 'Espresso Black',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Beverage, knitwear, and urban lifestyle commercial model operating across South Delhi studios. Ideal for candid editorial storytelling and digital print.',
    studioAddress: 'Suite 302, One Style Mile Courtyard, Mehrauli, New Delhi 110030',
    availability: 'Available',
    status: 'published',
    featured: false,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-gurgaon-naina',
    fullName: 'Naina Kulkarni',
    slug: 'naina-kulkarni',
    citySlug: 'gurgaon',
    cityLabel: 'Gurgaon (Gurugram)',
    division: 'Digital Talent',
    imageUrl: STUDIO_MEDIA_ASSETS.gurgaonBrickPortrait,
    heightCm: 171,
    measurements: '31-24-34',
    shoeSize: 'UK 5.5',
    hairColor: 'Warm Brown',
    eyeColor: 'Hazel',
    bioDetails:
      'New-face digital creator and streetwear catalog model represented out of Gurugram. Specializes in haircare, eyewear, and youth streetwear campaigns.',
    studioAddress: 'Level 4, Two Horizon Center, Golf Course Road, Gurugram, Haryana 122002',
    availability: 'Available',
    status: 'published',
    featured: false,
    authorId: 'starter',
    source: 'starter',
  },
];

export const STARTER_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-autumn-casting-notes',
    title: 'Inside the Autumn Runway Casting Circuit: Delhi, Mumbai & Kolkata',
    slug: 'autumn-runway-casting-circuit',
    category: 'Runway Notes',
    citySlug: 'delhi',
    coverImageUrl: STUDIO_MEDIA_ASSETS.heroRunway,
    excerpt:
      'How creative directors across Mehrauli, Bandra West, and Ballygunge are prioritizing movement, natural texture, and architectural poise this season.',
    content:
      'Across India’s flagship fashion corridors, the autumn casting calendar signals a decisive shift away from over-styled theatricality toward quiet architectural poise. During our recent open-call sessions in Mehrauli, Delhi and Bandra West, Mumbai, casting directors focused closely on how talent inhabits unlined wool tailoring and handwoven silk in natural daylight.\n\nModels arriving for go-sees are encouraged to keep digitals stripped back: clean denim or tailored neutrals, natural hair movement, and zero heavy contour. Walk pacing has slowed deliberately—giving garments room to breathe across concrete and heritage stone runways.\n\nIn Kolkata and Hyderabad, heritage textile houses are pairing senior editorial faces with emerging digital talent to bridge traditional loom craft with global lookbook minimalism.',
    authorName: 'Vikramaditya Sen',
    readMinutes: 4,
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'blog-regional-studio-guide',
    title: 'Preparing Your First Digital Comp Card & Studio Portfolio in NCR',
    slug: 'preparing-digital-comp-card-ncr',
    category: 'Casting Guide',
    citySlug: 'noida',
    coverImageUrl: STUDIO_MEDIA_ASSETS.backstageBlog,
    excerpt:
      'Exact measurements, natural window-light polaroids, and studio etiquette expected at our Noida Film City and Gurugram casting desks.',
    content:
      'Every successful booking begins with an honest, up-to-date comp card. Whether you are walking into our Film City Sector 16A studio in Noida or submitting digitals to our Golf Course Road desk in Gurugram, casting producers rely on accurate height in centimeters, current tailoring measurements, and unretouched daylight portraits.\n\nAvoid heavy studio filters or dramatic theatrical makeup on your primary polaroids. Four clear frames—straight-on headshot, natural profile, three-quarter length, and full-length posture—allow clients to visualize you seamlessly inside a commercial or editorial brief.\n\nKeep your studio representation address and regional availability current in the roster so production coordinators can confirm call sheets within hours.',
    authorName: 'Rhea Malhotra',
    readMinutes: 5,
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'blog-bengaluru-minimalist-wave',
    title: 'Why Bengaluru & Gujarat Are Shaping India’s Clean Luxury Lookbooks',
    slug: 'bengaluru-gujarat-clean-luxury-lookbooks',
    category: 'Regional Spotlight',
    citySlug: 'bengaluru',
    coverImageUrl: STUDIO_MEDIA_ASSETS.bengaluruOutdoorPortrait,
    excerpt:
      'From Indiranagar design lofts to Ahmedabad textile studios, independent labels are redefining commercial fashion photography.',
    content:
      'Over the past twelve months, some of the country’s most refined lookbook campaigns have emerged outside traditional coastal studios. In Bengaluru (Indiranagar), contemporary womenswear and clean skincare brands are commissioning intimate, daylight-driven shoots featuring understated drape and warm travertine palettes.\n\nSimultaneously, textile ateliers in Ahmedabad and Surat are elevating ethnic catalogue production into museum-grade editorial monographs. By uniting precise tailoring measurements with calm architectural backdrops, regional campaigns now compete directly with international seasonal publications.',
    authorName: 'Nandini Rao',
    readMinutes: 3,
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
];

export const STARTER_FEEDBACK: ClientFeedback[] = [
  {
    id: 'fb-mumbai-solis',
    reviewerName: 'Meera Sanghvi',
    roleOrCompany: 'Creative Director, Solis Atelier',
    citySlug: 'mumbai',
    division: 'Editorial',
    rating: 5,
    campaignTitle: 'Bandra Resort Print Lookbook',
    comment:
      'We booked three editorial models through the Bandra West studio desk with 36 hours notice. Every comp card matched set measurements accurately, and the call sheet execution saved our production half a studio day.',
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'fb-noida-loom',
    reviewerName: 'Devansh Bhatia',
    roleOrCompany: 'Head of Production, Loom & Clay D2C',
    citySlug: 'noida',
    division: 'Commercial',
    rating: 5,
    campaignTitle: 'Film City 42-Look Seasonal Catalog',
    comment:
      'Coordinating a two-day D2C e-commerce shoot in Noida Sector 16A was effortless. The talent arrived wardrobe-briefed and kept consistent pacing across 42 outfit changes without rushing lighting setups.',
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'fb-delhi-mehrauli',
    reviewerName: 'Kabir Malhotra',
    roleOrCompany: 'Runway Producer, Mehrauli Design Guild',
    citySlug: 'delhi',
    division: 'Runway',
    rating: 5,
    campaignTitle: 'South Delhi Autumn Bridal Showcase',
    comment:
      'Outstanding runway discipline and walk rehearsal coordination from the New Delhi office. Fittings ran strictly on schedule and final backstage lineup changes were handled with complete composure.',
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'fb-bengaluru-verve',
    reviewerName: 'Anjali Nair',
    roleOrCompany: 'Brand Lead, Verve Botanicals',
    citySlug: 'bengaluru',
    division: 'Commercial',
    rating: 5,
    campaignTitle: 'Indiranagar Clean Beauty Campaign',
    comment:
      'Transparent rate terms and genuinely authentic unretouched polaroids made shortlisting effortless. Our Indiranagar daylight skincare shoot wrapped two hours ahead of schedule.',
    status: 'published',
    authorId: 'starter',
    source: 'starter',
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  header: {
    brandName: 'Kavya Atelier',
    logoImageUrl: '',
    navRosterLabel: 'Roster',
    navCitiesLabel: 'Cities',
    navBlogLabel: 'Journal',
    ctaLabel: 'Book Talent',
  },
  hero: {
    eyebrow: 'Editorial & Commercial Modeling Showcase',
    titlePrefix: 'Curated Runway & Print Talent',
    titleHighlight: 'Across Eight Fashion Hubs',
    subtitle:
      'Verified studio portfolios, tailoring measurements, and casting representation across Noida, Delhi, Gurugram, Mumbai, Hyderabad, Bengaluru, Gujarat, and Kolkata.',
    backgroundImageUrl: STUDIO_MEDIA_ASSETS.heroRunway,
    primaryCtaLabel: 'Request Casting Shortlist',
    secondaryCtaLabel: 'Explore 8 City Pages',
    highlights: [
      '08 Regional Casting Studios',
      'Verified Comp Cards & Specs',
      '48h Booking Dispatch',
    ],
  },
  spotlight: {
    eyebrow: 'Premier Modeling Agency',
    headingPrefix: 'India Modeling Agency with',
    headingHighlight: 'Verified Models & Direct Studio Contact.',
    paragraph1:
      'Through Kavya Atelier, brands and casting producers can connect directly with our studio desk to book verified fashion, editorial, runway, and commercial talent.',
    paragraph2:
      'Representing fashion editorial, commercial shoots, runway presentations, bridal couture, and catalog lookbooks across Noida, Delhi, Gurugram, Mumbai, Hyderabad, Bengaluru, Gujarat, and Kolkata.',
    overrideImageUrl: '',
    card1Value: '100%',
    card1Label: 'Professional & Direct Studio Booking',
    card2Value: 'Verified',
    card2Label: 'Authentic Profiles & Real Portfolios',
    deskHoursLabel: 'Mon – Sat · 10:30 AM – 7:00 PM',
    contactButtonLabel: 'Contact Studio Desk',
  },
  sections: {
    portfolioEyebrow: 'Exclusive 2027 Portfolio',
    portfolioTitlePrefix: 'Browse Professional',
    portfolioTitleHighlight: 'India Models',
    portfolioTitleSuffix: '· Select from Our Exclusive Portfolios',
    portfolioSubtitle:
      'Discover our curated roster of professional fashion and commercial models for brand campaigns, editorial shoots, runway, and commercial assignments.',
    listingsEyebrow: 'Featured Listings',
    listingsTitleHighlight: 'Trending Models & Real',
    listingsTitleSuffix: 'Portfolios',
    listingsSubtitle:
      'Browse available model listings and connect directly with our studio desk.',
    citiesEyebrow: 'Regional Representation',
    citiesTitle: 'Browse Talent by State & City',
    blogEyebrow: 'Atelier Dispatches',
    blogTitle: 'Journal & Casting Notes',
  },
  proofStats: [
    { value: '08', label: 'State & City Studio Desks' },
    { value: '13', label: 'Active Represented Profiles' },
    { value: '05', label: 'Runway & Editorial Divisions' },
    { value: '48h', label: 'Regional Comp-Card Turnaround' },
  ],
  customArticle: {
    enabled: false,
    eyebrow: 'Editorial Feature',
    title: 'Seasonal Lookbook & Casting Direction 2027',
    authorName: 'Kavya Editorial Desk',
    coverImageUrl: STUDIO_MEDIA_ASSETS.backstageBlog,
    excerpt:
      'Write and publish a featured editorial note or brand announcement directly on the homepage whenever needed.',
    body:
      'Kavya Atelier coordinates runway, print, and commercial bookings across eight Indian fashion hubs.\n\nUse the Admin Studio to customize this featured homepage article, update imagery, or publish new journal dispatches anytime.',
  },
  trust: {
    eyebrow: 'Agency Standards',
    headingPrefix: 'Your Production, Privacy &',
    headingHighlight: 'Trust Always Come First',
    subtitle:
      'We focus on what creative directors value most: verified portfolios, punctual call times, and protected campaign briefs.',
    items: [
      {
        eyebrow: 'Verified Identity',
        title: '100% Verified Studio Portfolios',
        description:
          'Every model on our roster completes in-studio polaroids, verified measurements, and live video introductions so your casting shortlist matches on set.',
      },
      {
        eyebrow: 'Transparent Contracts',
        title: 'Clear Call Sheets & Usage Terms',
        description:
          'Upfront rate cards, documented usage rights, and structured booking agreements protect both brands and talent with zero hidden fees.',
      },
      {
        eyebrow: 'Premier Representation',
        title: 'Disciplined & Set-Ready Talent',
        description:
          'Experienced runway, editorial, and commercial models briefed ahead of call time to bring punctuality, poise, and creative range to every shoot.',
      },
      {
        eyebrow: 'Strict Confidentiality',
        title: 'Campaign Embargo & NDA Privacy',
        description:
          'All unreleased lookbooks, seasonal collections, and casting briefs remain confidential under agency non-disclosure standards.',
      },
    ],
  },
  faq: {
    agencyLabel: 'Model Agency',
    helpTitle: 'Need a Little Help?',
    helpDescription:
      'Our team can help you navigate the India model directory and shortlist the right talent for your shoot.',
    locationLine: 'Noida · Delhi · Gurugram · Mumbai · Bengaluru',
    supportHours: 'Mon – Sat · 10:30 AM – 7:00 PM',
    contactButtonLabel: 'Contact Our Team',
    eyebrow: 'Good To Know',
    heading: 'Queries To Know Before Booking',
    items: [
      {
        question: 'Are Models Available For Commercial Shoots At Any Time?',
        answer:
          'Our roster operates through scheduled studio slots and advance call sheets. Contact our booking desk with your shoot dates and concept brief for rapid confirmation and flexible call times.',
      },
      {
        question: 'How To Book Professional Models?',
        answer:
          'Select a talent profile to review their comp card, measurements, and studio address, then click "Book Now" or "Book Studio Call" to submit your brand brief, shoot date, and usage requirements.',
      },
      {
        question: 'How Do You Contact A Model’s Booking Agent Or Studio Coordinator?',
        answer:
          'Every regional hub has a dedicated casting coordinator listed on its city page. Use the "Contact Our Team" button to send your production details directly to our desk.',
      },
      {
        question: 'What Categories Of Models Do You Represent?',
        answer:
          'Kavya Atelier represents Runway, Editorial, Commercial, Bridal & Couture, and Digital Talent across seasonal campaigns, e-commerce catalogs, fashion weeks, and brand films.',
      },
      {
        question: 'How Are Booking Rates & Campaign Licenses Structured?',
        answer:
          'Rates depend on shoot duration (half-day, full-day, or multi-day campaigns), usage rights (digital, print, outdoor, or broadcast), and travel requirements. Transparent estimates are shared within 24–48 hours.',
      },
      {
        question: 'Are The Portfolios & Measurements Verified?',
        answer:
          'Yes. All represented profiles undergo studio verification with updated tailoring specs, recent unretouched polaroids, and current city representation details managed in our agency registry.',
      },
      {
        question: 'Can Production Houses Request Custom Shortlists Across Multiple Cities?',
        answer:
          'Yes. Our casting coordinators synchronize talent shortlists across Noida, Delhi, Gurugram, Mumbai, Hyderabad, Bengaluru, Gujarat, and Kolkata for multi-city productions.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: 'Your Creative Success Is Our Priority',
    headingPrefix: 'Ready to Work with India’s',
    headingHighlight: 'Top Modeling Talent?',
    description:
      'Get in touch with Kavya Atelier for model bookings, talent casting, and production inquiries. Our regional team is available to assist you with availability, comp cards, and shoot requirements.',
    primaryButtonLabel: 'Book Studio Call',
    secondaryButtonLabel: 'Send Casting Brief',
    bottomTagline: 'Noida · Delhi · Gurugram · Mumbai · Hyderabad · Bengaluru · Gujarat · Kolkata',
  },
  footer: {
    preFooterEyebrow: 'Modeling Agency & Talent Casting',
    preFooterHeading: 'Looking for Professional, Verified Models in India?',
    preFooterDescription:
      'Discover our curated roster of experienced fashion, commercial, and runway models available for brand campaigns, editorial shoots, and corporate projects across eight regional hubs.',
    preFooterCallLabel: 'Contact Studio Desk',
    preFooterBriefLabel: 'Send Casting Brief',
    trustStrip: [
      'Verified Brand Contracts',
      '100% Verified Model Portfolios',
      'Fast Booking Response',
      'Professional Talent Only',
    ],
    brandNamePrefix: 'Kavya',
    brandNameAccent: 'Atelier',
    brandSubtitle: 'Modeling Agency & Talent Directory',
    brandDescription:
      'Explore professional fashion models, commercial talent, verified portfolios, and casting resources across India.',
    hqAddress: 'One Style Mile Courtyard, Mehrauli, New Delhi 110030',
    contactDeskLabel: 'Book Regional Talent Desk',
    copyrightText: '© 2026 Kavya Atelier Talent Management',
    regionsSummary: 'Noida · Delhi · Gurugram · Mumbai · Hyderabad · Bengaluru · Gujarat · Kolkata',
  },
  status: 'published',
};

