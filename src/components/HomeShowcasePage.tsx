import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from '../data/showcaseCatalog';
import { VALID_DIVISIONS } from '../lib/validators';
import type {
  BlogPost,
  CitySlug,
  ClientFeedback,
  Division,
  LocationOffice,
  ModelProfile,
  SiteConfig,
} from '../types/modeling';
import { AgencySpotlightSection } from './AgencySpotlightSection';
import { BookingFaqSection } from './BookingFaqSection';
import { EditorialImage } from './EditorialImage';
import { ExclusivePortfolioSection } from './ExclusivePortfolioSection';
import { FeedbackSection } from './FeedbackSection';
import type { QuickEditMode } from './HomeQuickEditModal';
import { ModelCard } from './ModelCard';
import { StudioCtaBanner } from './StudioCtaBanner';
import { TrustStandardsSection } from './TrustStandardsSection';

interface HomeShowcasePageProps {
  models: ModelProfile[];
  posts: BlogPost[];
  feedbackItems: ClientFeedback[];
  locations: LocationOffice[];
  siteConfig?: SiteConfig;
  user: User | null;
  isAuthorizedAdmin?: boolean;
  loading: boolean;
  onRefreshPublicData: () => Promise<void>;
  onSelectModel: (model: ModelProfile) => void;
  onBookModel: (model: ModelProfile) => void;
  onVisitCity: (citySlug: CitySlug) => void;
  onOpenBlog: (postId?: string) => void;
  onOpenLocations: () => void;
  onOpenBooking: () => void;
  onGoAdmin?: () => void;
  onQuickEdit?: (mode: QuickEditMode) => void;
}

export function HomeShowcasePage({
  models,
  posts,
  feedbackItems,
  locations,
  siteConfig = DEFAULT_SITE_CONFIG,
  user,
  isAuthorizedAdmin = false,
  loading,
  onRefreshPublicData,
  onSelectModel,
  onBookModel,
  onVisitCity,
  onOpenBlog,
  onOpenLocations,
  onOpenBooking,
  onGoAdmin,
  onQuickEdit,
}: HomeShowcasePageProps) {
  const [selectedDivision, setSelectedDivision] = useState<'All' | Division>('All');
  const [selectedCity, setSelectedCity] = useState<'all' | CitySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return models.filter((m) => {
      if (selectedDivision !== 'All' && m.division !== selectedDivision) return false;
      if (selectedCity !== 'all' && m.citySlug !== selectedCity) return false;
      if (
        q &&
        !m.fullName.toLowerCase().includes(q) &&
        !m.cityLabel.toLowerCase().includes(q) &&
        !m.studioAddress.toLowerCase().includes(q) &&
        !m.bioDetails.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [models, selectedDivision, selectedCity, searchQuery]);

  const modelCountByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of models) {
      counts[m.citySlug] = (counts[m.citySlug] || 0) + 1;
    }
    return counts;
  }, [models]);

  const quickEdit = (mode: QuickEditMode) => {
    if (onQuickEdit) onQuickEdit(mode);
  };

  return (
    <main>
      {/* Authorized Admin Quick-Control Strip (visible only when signed in as admin) */}
      {isAuthorizedAdmin && onQuickEdit && (
        <div className="bg-[#181E30] text-white border-b border-white/15">
          <div className="max-w-[1280px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#FFE270]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admin Live Mode Active</span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => quickEdit({ kind: 'site', section: 'header' })}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                Edit Header
              </button>
              <button
                type="button"
                onClick={() => quickEdit({ kind: 'site', section: 'hero' })}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                Edit Hero &amp; Photo
              </button>
              <button
                type="button"
                onClick={() => quickEdit({ kind: 'article', post: null })}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#D8005F] hover:bg-[#B80050] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Write Article</span>
              </button>
              <button
                type="button"
                onClick={() => quickEdit({ kind: 'model' })}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-white text-[#D8005F] hover:bg-[#FFF0F6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Model</span>
              </button>
              <button
                type="button"
                onClick={() => quickEdit({ kind: 'site', section: 'footer' })}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                Edit Footer
              </button>
              {onGoAdmin && (
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[#FFE270]/60 text-[#FFE270] hover:bg-[#FFE270] hover:text-[#181E30] cursor-pointer"
                >
                  Full Admin Studio
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Width Rose-Magenta Editorial Hero */}
      <section className="relative overflow-hidden bg-[#2D0819] text-white">
        <div className="absolute inset-0">
          <EditorialImage
            src={siteConfig.hero.backgroundImageUrl}
            alt="Kavya Atelier editorial runway showcase"
            fallbackTitle={siteConfig.header.brandName}
            className="w-full h-full object-cover object-[center_20%] opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#3A0920]/85 via-[#4D0B2B]/70 to-[#290616]/90"
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 py-20 sm:py-24 text-center space-y-6">
          {isAuthorizedAdmin && onQuickEdit && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => quickEdit({ kind: 'site', section: 'hero' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 border border-white/40 text-white hover:bg-white hover:text-[#D8005F] transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Hero Text &amp; Image</span>
              </button>
            </div>
          )}

          <p className="text-xs font-semibold tracking-widest uppercase text-[#FFC2DC]">
            {siteConfig.hero.eyebrow}
          </p>

          <h1
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.hero.titlePrefix}{' '}
            <span className="text-[#FF4F9A]">{siteConfig.hero.titleHighlight}</span>
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
            {siteConfig.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-7 py-3 rounded-full text-sm font-bold bg-[#D8005F] text-white hover:bg-[#B80050] shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {siteConfig.hero.primaryCtaLabel}
            </button>
            <button
              type="button"
              onClick={onOpenLocations}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold bg-white text-[#D8005F] hover:bg-[#FFF0F6] shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{siteConfig.hero.secondaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs text-white/90">
            {siteConfig.hero.highlights.map((hl, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7AB4]" />
                <span>{hl}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {models.length > 0 && (
        <AgencySpotlightSection
          titleCity="India"
          featuredModel={models.find((m) => m.featured) || models[0]}
          totalModelsCount={models.length}
          spotlightConfig={siteConfig.spotlight}
          onSelectModel={onSelectModel}
          onOpenBooking={onOpenBooking}
          onAdminEdit={
            isAuthorizedAdmin && onQuickEdit
              ? () => quickEdit({ kind: 'site', section: 'spotlight' })
              : undefined
          }
        />
      )}

      <ExclusivePortfolioSection
        regionLabel="India"
        models={models}
        headings={siteConfig.sections}
        onSelectModel={onSelectModel}
        onAdminEdit={
          isAuthorizedAdmin && onQuickEdit
            ? () => quickEdit({ kind: 'site', section: 'sections' })
            : undefined
        }
      />

      {/* Featured Horizontal Model Listings */}
      <section className="bg-[#FFF9FB] border-b border-[#F4D6E4] py-16">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D8005F]">
              {siteConfig.sections.listingsEyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1F1219]">
              <span className="text-[#D8005F]">
                {siteConfig.sections.listingsTitleHighlight}
              </span>{' '}
              {siteConfig.sections.listingsTitleSuffix}
            </h2>
            <p className="text-sm text-[#593F4C]">{siteConfig.sections.listingsSubtitle}</p>
            {isAuthorizedAdmin && onQuickEdit && (
              <div className="pt-2 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => quickEdit({ kind: 'model' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#D8005F] text-white cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Model Here</span>
                </button>
                <button
                  type="button"
                  onClick={() => quickEdit({ kind: 'site', section: 'sections' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#D8005F] text-[#D8005F] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Titles</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#F4D6E4] pb-5">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['All', ...VALID_DIVISIONS] as const).map((div) => (
                <button
                  key={div}
                  type="button"
                  onClick={() => setSelectedDivision(div)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedDivision === div
                      ? 'bg-[#D8005F] text-white'
                      : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#A37B8E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, city, or address..."
                  aria-label="Search modeling roster"
                  className="pl-9 pr-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg text-[#1F1219] w-60 focus:outline-none focus:border-[#D8005F]"
                />
              </div>

              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value as 'all' | CitySlug)}
                aria-label="Filter by city"
                className="px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
              >
                <option value="all">All 8 Cities / States</option>
                {locations.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.cityName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="space-y-5">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white border border-[#F4D6E4] rounded-2xl h-56 animate-pulse"
                />
              ))}
            </div>
          ) : filteredModels.length === 0 ? (
            <div className="bg-white border border-[#F4D6E4] rounded-2xl p-12 text-center space-y-3">
              <p className="font-editorial text-2xl text-[#1F1219]">
                No profiles match these filters
              </p>
              <p className="text-sm text-[#6E4F5E]">
                Try resetting the city or division filter to view all represented talent.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision('All');
                  setSelectedCity('all');
                  setSearchQuery('');
                }}
                className="mt-2 px-5 py-2 rounded-full text-xs font-semibold bg-[#D8005F] text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredModels.map((model) => (
                <ModelCard
                  key={model.id}
                  model={model}
                  onSelect={onSelectModel}
                  onBookModel={onBookModel}
                  onCityClick={onVisitCity}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Crisp White 4-Column Proof Strip */}
      <section className="bg-white border-b border-[#F4D6E4]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F4D6E4]">
            {siteConfig.proofStats.map((stat, idx) => (
              <div key={idx} className="p-5 sm:p-6">
                <p className="font-mono text-2xl tabular-nums font-semibold text-[#D8005F]">
                  {idx === 1 && (stat.value === '09' || stat.value === '13')
                    ? String(models.length).padStart(2, '0')
                    : stat.value}
                </p>
                <p className="text-xs text-[#6E4F5E] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Blush Pink Regional State & City Individual Pages Section */}
      <section className="bg-[#FFF5F9] border-b border-[#F4D6E4] py-16">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F4D6E4] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#D8005F]">
                {siteConfig.sections.citiesEyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219]">
                {siteConfig.sections.citiesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenLocations}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D8005F] hover:text-[#9E0045] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>All Studio Offices</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((loc) => {
              const count = modelCountByCity[loc.slug] || 0;
              return (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => onVisitCity(loc.slug)}
                  className="group text-left bg-white border border-[#F4D6E4] rounded-xl p-5 hover:border-[#D8005F] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7A5969]">
                      <span>{loc.stateName}</span>
                      <span className="font-mono tabular-nums text-[#D8005F] font-medium">
                        {count} {count === 1 ? 'Model' : 'Models'}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1F1219] group-hover:text-[#D8005F] transition-colors">
                      {loc.cityName}
                    </h3>
                    <p className="text-xs text-[#593F4C] line-clamp-2 leading-relaxed">
                      {loc.overview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#FAECF2] flex items-start gap-2 text-xs text-[#6E4F5E]">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#D8005F]" />
                    <span className="line-clamp-2">{loc.studioAddress}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Featured Homepage Article Block (Editable & Toggleable by Admin) */}
      {siteConfig.customArticle.enabled && (
        <section className="bg-white border-b border-[#F4D6E4] py-16">
          <div className="max-w-[1280px] mx-auto px-6">
            <article className="bg-[#FFF9FB] border border-[#F4D6E4] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#FCE8F0]">
                <EditorialImage
                  src={siteConfig.customArticle.coverImageUrl}
                  alt={siteConfig.customArticle.title}
                  fallbackTitle={siteConfig.customArticle.eyebrow}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#D8005F]">
                    {siteConfig.customArticle.eyebrow} · {siteConfig.customArticle.authorName}
                  </p>
                  {isAuthorizedAdmin && onQuickEdit && (
                    <button
                      type="button"
                      onClick={() => quickEdit({ kind: 'site', section: 'customArticle' })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#D8005F] hover:underline cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit Feature Article</span>
                    </button>
                  )}
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219] leading-tight">
                  {siteConfig.customArticle.title}
                </h2>
                <p className="text-base font-medium text-[#4A323E] leading-relaxed">
                  {siteConfig.customArticle.excerpt}
                </p>
                <div className="space-y-3 text-sm text-[#593F4C] leading-relaxed pt-1">
                  {siteConfig.customArticle.body
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Soft Blush Pink Journal & Admin Articles Showcase on Homepage */}
      <section className="bg-[#FFF5F9] border-t border-[#F4D6E4] py-16">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F4D6E4] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#D8005F]">
                {siteConfig.sections.blogEyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219]">
                {siteConfig.sections.blogTitle}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {isAuthorizedAdmin && onQuickEdit && (
                <>
                  <button
                    type="button"
                    onClick={() => quickEdit({ kind: 'article', post: null })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Write New Article</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => quickEdit({ kind: 'site', section: 'customArticle' })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-[#D8005F] text-[#D8005F] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Homepage Feature Story</span>
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => onOpenBlog()}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D8005F] hover:text-[#9E0045] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Read Full Journal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.slice(0, 6).map((post) => (
              <article
                key={post.id}
                className="group bg-white border border-[#F4D6E4] rounded-xl flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onOpenBlog(post.id)}
                  className="aspect-[4/3] w-full bg-[#FCE8F0] overflow-hidden cursor-pointer"
                >
                  <EditorialImage
                    src={post.coverImageUrl}
                    alt={post.title}
                    fallbackTitle={post.category}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#7A5969] flex-wrap">
                      <span className="text-[#D8005F] font-medium">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{post.readMinutes} min read</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenBlog(post.id)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-editorial text-2xl font-semibold text-[#1F1219] group-hover:text-[#D8005F] transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </button>
                    <p className="text-sm text-[#593F4C] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenBlog(post.id)}
                      className="text-left text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
                    >
                      Read Article
                    </button>
                    {isAuthorizedAdmin && onQuickEdit && (
                      <button
                        type="button"
                        onClick={() => quickEdit({ kind: 'article', post })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A5969] hover:text-[#D8005F] cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TrustStandardsSection
        regionName="India"
        trustConfig={siteConfig.trust}
        onAdminEdit={
          isAuthorizedAdmin && onQuickEdit
            ? () => quickEdit({ kind: 'site', section: 'trust' })
            : undefined
        }
      />

      <FeedbackSection
        regionName="India"
        feedbackItems={feedbackItems}
        user={user}
        isAuthorizedAdmin={isAuthorizedAdmin}
        onRefreshPublicData={onRefreshPublicData}
        onOpenAdminFeedback={onGoAdmin}
      />

      <BookingFaqSection
        regionName="India"
        locationLine={siteConfig.faq.locationLine}
        supportHours={siteConfig.faq.supportHours}
        faqConfig={siteConfig.faq}
        onOpenBooking={onOpenBooking}
        onAdminEdit={
          isAuthorizedAdmin && onQuickEdit
            ? () => quickEdit({ kind: 'site', section: 'faq' })
            : undefined
        }
      />

      <StudioCtaBanner
        regionName="India"
        studioAddress={siteConfig.ctaBanner.bottomTagline}
        bannerConfig={siteConfig.ctaBanner}
        onOpenBooking={onOpenBooking}
        onAdminEdit={
          isAuthorizedAdmin && onQuickEdit
            ? () => quickEdit({ kind: 'site', section: 'ctaBanner' })
            : undefined
        }
      />
    </main>
  );
}
