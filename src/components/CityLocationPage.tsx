import { useMemo, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { ArrowLeft, ArrowRight, Clock, MapPin, Search, User } from 'lucide-react';
import { VALID_DIVISIONS } from '../lib/validators';
import type {
  BlogPost,
  CitySlug,
  ClientFeedback,
  Division,
  LocationOffice,
  ModelProfile,
} from '../types/modeling';
import { AgencySpotlightSection } from './AgencySpotlightSection';
import { BookingFaqSection } from './BookingFaqSection';
import { EditorialImage } from './EditorialImage';
import { ExclusivePortfolioSection } from './ExclusivePortfolioSection';
import { FeedbackSection } from './FeedbackSection';
import { ModelCard } from './ModelCard';
import { StudioCtaBanner } from './StudioCtaBanner';
import { TrustStandardsSection } from './TrustStandardsSection';

interface CityLocationPageProps {
  citySlug: CitySlug;
  locations: LocationOffice[];
  models: ModelProfile[];
  posts: BlogPost[];
  feedbackItems: ClientFeedback[];
  user: FirebaseUser | null;
  isAuthorizedAdmin?: boolean;
  onRefreshPublicData: () => Promise<void>;
  onVisitCity: (citySlug: CitySlug) => void;
  onSelectModel: (model: ModelProfile) => void;
  onBookModel: (model: ModelProfile) => void;
  onOpenBooking: (citySlug: CitySlug) => void;
  onOpenBlog: (postId?: string) => void;
  onGoAdmin: () => void;
  onGoHome: () => void;
}

export function CityLocationPage({
  citySlug,
  locations,
  models,
  posts,
  feedbackItems,
  user,
  isAuthorizedAdmin = false,
  onRefreshPublicData,
  onVisitCity,
  onSelectModel,
  onBookModel,
  onOpenBooking,
  onOpenBlog,
  onGoAdmin,
  onGoHome,
}: CityLocationPageProps) {
  const [divisionFilter, setDivisionFilter] = useState<'All' | Division>('All');
  const [query, setQuery] = useState('');

  const office = locations.find((l) => l.slug === citySlug) || locations[0];

  const allCityModels = useMemo(
    () => models.filter((m) => m.citySlug === citySlug),
    [models, citySlug]
  );

  const cityModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCityModels.filter((m) => {
      if (divisionFilter !== 'All' && m.division !== divisionFilter) return false;
      if (
        q &&
        !m.fullName.toLowerCase().includes(q) &&
        !m.bioDetails.toLowerCase().includes(q) &&
        !m.studioAddress.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [allCityModels, divisionFilter, query]);

  const cityPosts = useMemo(
    () => posts.filter((p) => p.citySlug === citySlug || p.citySlug === 'all').slice(0, 2),
    [posts, citySlug]
  );

  return (
    <main className="bg-white">
      {/* Blush Pink City Header Band */}
      <section className="bg-[#FFF5F9] border-b border-[#F4D6E4] pt-8 pb-12">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to National Roster</span>
              </button>
              <span className="text-xs text-[#7A5969]">State &amp; City Directory</span>
            </div>

            <nav
              aria-label="Regional location pages"
              className="flex items-center gap-2 overflow-x-auto pb-2"
            >
              {locations.map((loc) => (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => {
                    setDivisionFilter('All');
                    setQuery('');
                    onVisitCity(loc.slug);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    loc.slug === citySlug
                      ? 'bg-[#D8005F] text-white'
                      : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
                  }`}
                >
                  {loc.cityName}
                </button>
              ))}
            </nav>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#7A5969]">
                  <span className="text-[#D8005F] font-semibold">{office.stateName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{office.regionTag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {cityModels.length} Active {cityModels.length === 1 ? 'Model' : 'Models'}
                  </span>
                </div>

                <h1
                  className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F1219] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {office.cityName} Modeling Division
                </h1>

                <p className="text-base text-[#593F4C] leading-relaxed max-w-2xl">
                  {office.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking(citySlug)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer"
                >
                  Book {office.altLabel || office.cityName} Talent
                </button>
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold border border-[#F0C8DA] bg-white text-[#1F1219] hover:bg-[#FCE8F0] transition-colors cursor-pointer"
                >
                  Add Model to {office.altLabel || office.cityName}
                </button>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#D8005F]">Regional Casting Studio</p>

                <div className="flex items-start gap-2.5 text-sm text-[#1F1219]">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#D8005F]" strokeWidth={1.7} />
                  <span className="leading-relaxed">{office.studioAddress}</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#593F4C]">
                  <Clock className="w-4 h-4 shrink-0 text-[#A37B8E]" />
                  <span>{office.castingHours}</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#593F4C]">
                  <User className="w-4 h-4 shrink-0 text-[#A37B8E]" />
                  <span>Casting Desk Lead: {office.coordinatorName}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FAECF2] flex items-center gap-2 text-xs text-[#6E4F5E] flex-wrap">
                {office.specialties.map((spec, idx) => (
                  <span key={spec} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{spec}</span>
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {allCityModels.length > 0 && (
        <AgencySpotlightSection
          titleCity={office.altLabel || office.cityName}
          office={office}
          featuredModel={allCityModels[0]}
          totalModelsCount={allCityModels.length}
          onSelectModel={onSelectModel}
          onOpenBooking={() => onOpenBooking(citySlug)}
        />
      )}

      <ExclusivePortfolioSection
        regionLabel={office.altLabel || office.cityName}
        models={allCityModels}
        onSelectModel={onSelectModel}
      />

      {/* Regional Roster Filter & Horizontal Listings */}
      <section className="bg-[#FFF9FB] py-14 border-b border-[#F4D6E4]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D8005F]">
              Featured Listings
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219]">
              <span className="text-[#D8005F]">Trending Models &amp; Real</span> Portfolios in{' '}
              {office.altLabel || office.cityName}
            </h2>
            <p className="text-sm text-[#593F4C]">
              Browse available {office.cityName} model listings and connect directly.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F4D6E4] pb-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['All', ...VALID_DIVISIONS] as const).map((div) => (
                <button
                  key={div}
                  type="button"
                  onClick={() => setDivisionFilter(div)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    divisionFilter === div
                      ? 'bg-[#D8005F] text-white'
                      : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[#A37B8E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${office.cityName} talent...`}
                aria-label={`Search ${office.cityName} talent`}
                className="pl-9 pr-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg text-[#1F1219] w-full md:w-64 focus:outline-none focus:border-[#D8005F]"
              />
            </div>
          </div>

          {cityModels.length === 0 ? (
            <div className="bg-white border border-[#F4D6E4] rounded-2xl p-12 text-center space-y-3">
              <h3 className="font-editorial text-2xl text-[#1F1219]">
                No profiles currently listed under this filter in {office.cityName}
              </h3>
              <p className="text-sm text-[#593F4C] max-w-md mx-auto">
                Use the Admin Studio to insert a model portrait, portfolio details, and studio address directly into {office.cityName}.
              </p>
              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDivisionFilter('All');
                    setQuery('');
                  }}
                  className="px-4 py-2 rounded-full text-xs font-semibold border border-[#F0C8DA] bg-white text-[#1F1219] cursor-pointer"
                >
                  Clear Filters
                </button>
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="px-5 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white cursor-pointer"
                >
                  Open Admin Studio
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {cityModels.map((model) => (
                <ModelCard
                  key={model.id}
                  model={model}
                  onSelect={onSelectModel}
                  onBookModel={onBookModel}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Regional Journal Dispatches */}
      {cityPosts.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-6 space-y-6 pt-8 border-t border-[#F4D6E4]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#1F1219]">
              Journal Notes from {office.cityName}
            </h2>
            <button
              type="button"
              onClick={() => onOpenBlog()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cityPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#F4D6E4] rounded-xl grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onOpenBlog(post.id)}
                  className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#FFF5F9] overflow-hidden cursor-pointer"
                >
                  <EditorialImage
                    src={post.coverImageUrl}
                    alt={post.title}
                    fallbackTitle={post.category}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-xs text-[#7A5969]">
                      <span className="text-[#D8005F] font-medium">{post.category}</span> ·{' '}
                      {post.readMinutes} min read
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenBlog(post.id)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#1F1219] hover:text-[#D8005F] transition-colors">
                        {post.title}
                      </h3>
                    </button>
                    <p className="text-xs text-[#593F4C] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBlog(post.id)}
                    className="text-left text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
                  >
                    Read Dispatch
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <TrustStandardsSection regionName={office.altLabel || office.cityName} />

      <FeedbackSection
        regionName={office.altLabel || office.cityName}
        citySlugFilter={citySlug}
        feedbackItems={feedbackItems}
        user={user}
        isAuthorizedAdmin={isAuthorizedAdmin}
        onRefreshPublicData={onRefreshPublicData}
        onOpenAdminFeedback={onGoAdmin}
      />

      <BookingFaqSection
        regionName={office.altLabel || office.cityName}
        locationLine={office.studioAddress}
        supportHours={office.castingHours}
        onOpenBooking={() => onOpenBooking(citySlug)}
      />

      <StudioCtaBanner
        regionName={office.altLabel || office.cityName}
        studioAddress={office.studioAddress}
        onOpenBooking={() => onOpenBooking(citySlug)}
      />
    </main>
  );
}
