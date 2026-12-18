import type {
  BlogPost,
  CitySlug,
  LocationOffice,
  ModelProfile,
  SiteConfig,
} from '../types/modeling';

export const STUDIO_MEDIA_ASSETS = {
  heroRunway: '/src/assets/images/hero_editorial_runway_1797577466787.jpg',
  mumbaiPortrait: '/src/assets/images/model_editorial_mumbai_1797577464446.jpg',
  delhiPortrait: '/src/assets/images/model_runway_delhi_1797577464400.jpg',
  bengaluruPortrait: '/src/assets/images/model_commercial_bengaluru_1797577464903.jpg',
  kolkataPortrait: '/src/assets/images/model_couture_kolkata_1797577466917.jpg',
  backstageBlog: '/src/assets/images/blog_backstage_studio_1797577466428.jpg',
} as const;

export const STUDIO_PRESET_IMAGES = [
  { label: 'Ivory Tailoring — Studio Portrait', url: STUDIO_MEDIA_ASSETS.mumbaiPortrait },
  { label: 'Architectural Coat — Menswear Portrait', url: STUDIO_MEDIA_ASSETS.delhiPortrait },
  { label: 'Champagne Silk — Commercial Portrait', url: STUDIO_MEDIA_ASSETS.bengaluruPortrait },
  { label: 'Handloom Couture — Editorial Portrait', url: STUDIO_MEDIA_ASSETS.kolkataPortrait },
  { label: 'Concrete Runway Trio — Editorial', url: STUDIO_MEDIA_ASSETS.heroRunway },
  { label: 'Lookbook Studio Fitting — Backstage', url: STUDIO_MEDIA_ASSETS.backstageBlog },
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
    imageUrl: STUDIO_MEDIA_ASSETS.bengaluruPortrait,
    heightCm: 174,
    measurements: '32-24-35',
    shoeSize: 'UK 6',
    hairColor: 'Espresso Brown',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Lead commercial print and D2C resortwear model based out of Noida Film City. Featured in 18 national seasonal lookbooks and digital fashion campaigns.',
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
    imageUrl: STUDIO_MEDIA_ASSETS.mumbaiPortrait,
    heightCm: 175,
    measurements: '32-24-34',
    shoeSize: 'UK 6',
    hairColor: 'Dark Brown',
    eyeColor: 'Hazel Brown',
    bioDetails:
      'Commercial and editorial fashion model based in Noida Extension. Specializing in ethnic wear, resort tailoring, catalog shoots, and digital brand campaigns with 3+ years of studio experience.',
    studioAddress: 'Sector 16B Studio Hub, Noida Extension, Greater Noida West, UP 201306',
    availability: 'Available',
    status: 'published',
    featured: true,
    authorId: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-delhi-arjun',
    fullName: 'Arjun Rathore',
    slug: 'arjun-rathore',
    citySlug: 'delhi',
    cityLabel: 'Delhi',
    division: 'Runway',
    imageUrl: STUDIO_MEDIA_ASSETS.delhiPortrait,
    heightCm: 186,
    measurements: '40-31-38',
    shoeSize: 'UK 9.5',
    hairColor: 'Jet Black',
    eyeColor: 'Dark Hazel',
    bioDetails:
      'Mainboard menswear runway model walking India Couture Week and New Delhi winter tailoring showcases. Known for structured outerwear and editorial portraiture.',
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
    imageUrl: STUDIO_MEDIA_ASSETS.mumbaiPortrait,
    heightCm: 177,
    measurements: '33-24-35',
    shoeSize: 'UK 6.5',
    hairColor: 'Chestnut',
    eyeColor: 'Amber Brown',
    bioDetails:
      'Architectural minimalism and luxury resortwear specialist representing Gurugram flagship campaigns. Frequent collaborator with contemporary Indian ateliers.',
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
      'Bandra-based editorial and beauty lead represented across Lakme Fashion Week presentations, monochrome studio portraits, and global skincare campaigns.',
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
    imageUrl: STUDIO_MEDIA_ASSETS.kolkataPortrait,
    heightCm: 175,
    measurements: '33-25-36',
    shoeSize: 'UK 6',
    hairColor: 'Natural Black',
    eyeColor: 'Dark Brown',
    bioDetails:
      'Fine jewellery and heritage handloom couture talent working out of Jubilee Hills. Known for poised studio grace and heirloom bridal campaigns.',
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
      'Contemporary minimalist fashion and sustainable craft model in Indiranagar, Bengaluru. Regular face for modern silk, linen, and clean beauty labels.',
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
    imageUrl: STUDIO_MEDIA_ASSETS.kolkataPortrait,
    heightCm: 173,
    measurements: '33-25-35',
    shoeSize: 'UK 5.5',
    hairColor: 'Dark Chestnut',
    eyeColor: 'Warm Brown',
    bioDetails:
      'Leading textile heritage and couture bridal model across Ahmedabad and Surat fashion houses, specializing in woven silk and architectural draping.',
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
      'Editorial art-house and handloom couture model based in Ballygunge, Kolkata. Celebrated for evocative monochrome spreads and contemporary Bengali textile showcases.',
    studioAddress: '18B Ballygunge Park Road, Kolkata, West Bengal 700019',
    availability: 'Available',
    status: 'published',
    featured: true,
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
    coverImageUrl: STUDIO_MEDIA_ASSETS.bengaluruPortrait,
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
    { value: '09', label: 'Active Represented Profiles' },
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

