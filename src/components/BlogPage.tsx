import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LOCATION_MAP } from '../data/showcaseCatalog';
import { VALID_BLOG_CATEGORIES } from '../lib/validators';
import type {
  BlogCategory,
  BlogPost,
  CitySlug,
  LocationOffice,
} from '../types/modeling';
import { EditorialImage } from './EditorialImage';

interface BlogPageProps {
  posts: BlogPost[];
  locations: LocationOffice[];
  activePostId?: string;
  onSelectPost: (postId?: string) => void;
  onVisitCity: (citySlug: CitySlug) => void;
  onGoAdmin: () => void;
}

export function BlogPage({
  posts,
  locations,
  activePostId,
  onSelectPost,
  onVisitCity,
  onGoAdmin,
}: BlogPageProps) {
  const [category, setCategory] = useState<'All' | BlogCategory>('All');
  const [regionFilter, setRegionFilter] = useState<'all' | CitySlug>('all');

  const activePost = useMemo(
    () => (activePostId ? posts.find((p) => p.id === activePostId) : undefined),
    [posts, activePostId]
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (regionFilter !== 'all' && p.citySlug !== regionFilter) return false;
      return true;
    });
  }, [posts, category, regionFilter]);

  if (activePost) {
    const cityOffice =
      activePost.citySlug !== 'all' ? LOCATION_MAP[activePost.citySlug] : undefined;

    return (
      <main className="max-w-3xl mx-auto px-6 py-12 space-y-8">
        <button
          type="button"
          onClick={() => onSelectPost(undefined)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Journal Articles</span>
        </button>

        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#7A5969] flex-wrap">
            <span className="text-[#D8005F] font-semibold">{activePost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{cityOffice ? cityOffice.cityName : 'All Regions'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{activePost.readMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>By {activePost.authorName}</span>
          </div>

          <h1
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F1219] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {activePost.title}
          </h1>

          <p className="text-base text-[#593F4C] leading-relaxed">
            {activePost.excerpt}
          </p>
        </header>

        <div className="aspect-[16/10] bg-[#FFF5F9] border border-[#F4D6E4] rounded-2xl overflow-hidden">
          <EditorialImage
            src={activePost.coverImageUrl}
            alt={activePost.title}
            fallbackTitle={activePost.category}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <article className="space-y-5 text-base text-[#2E1B24] leading-[1.8]">
          {activePost.content
            .split('\n')
            .filter((p) => p.trim().length > 0)
            .map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
        </article>

        {cityOffice && (
          <div className="bg-[#FFF5F9] border border-[#F4D6E4] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#D8005F]">Featured Regional Hub</p>
              <p className="font-editorial text-2xl font-semibold text-[#1F1219]">
                {cityOffice.cityName} · {cityOffice.stateName}
              </p>
              <p className="text-xs text-[#593F4C]">{cityOffice.studioAddress}</p>
            </div>
            <button
              type="button"
              onClick={() => onVisitCity(cityOffice.slug)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer shrink-0"
            >
              <span>View {cityOffice.cityName} Roster</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="bg-[#FFF5F9] min-h-screen py-12">
      <div className="max-w-[1280px] mx-auto px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F4D6E4] pb-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#D8005F]">Editorial Journal &amp; Casting Guides</p>
            <h1
              className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F1219] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Stories from the Runway &amp; Regional Casting Desks
            </h1>
            <p className="text-base text-[#593F4C] leading-relaxed">
              Production field notes, lookbook direction, and studio preparation guides published by our regional coordinators.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoAdmin}
            className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Publish Article in Admin
          </button>
        </div>

        {/* Category & Region Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['All', ...VALID_BLOG_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#D8005F] text-white'
                    : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as 'all' | CitySlug)}
            aria-label="Filter journal by city"
            className="px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
          >
            <option value="all">All Locations</option>
            {locations.map((loc) => (
              <option key={loc.slug} value={loc.slug}>
                {loc.cityName}
              </option>
            ))}
          </select>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="bg-white border border-[#F4D6E4] rounded-2xl p-12 text-center space-y-3">
            <p className="font-editorial text-2xl text-[#1F1219]">
              No journal articles match this filter
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setRegionFilter('all');
              }}
              className="px-5 py-2 rounded-full text-xs font-semibold bg-[#D8005F] text-white cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => {
              const regionName =
                post.citySlug === 'all'
                  ? 'All Regions'
                  : LOCATION_MAP[post.citySlug]?.cityName || post.citySlug;
              return (
                <article
                  key={post.id}
                  className="group bg-white border border-[#F4D6E4] rounded-xl flex flex-col overflow-hidden hover:border-[#D8005F] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onSelectPost(post.id)}
                    className="aspect-[4/3] w-full bg-[#FCE8F0] overflow-hidden cursor-pointer"
                  >
                    <EditorialImage
                      src={post.coverImageUrl}
                      alt={post.title}
                      fallbackTitle={post.category}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#7A5969] flex-wrap">
                        <span className="text-[#D8005F] font-medium">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{regionName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{post.readMinutes} min</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectPost(post.id)}
                        className="text-left cursor-pointer"
                      >
                        <h2 className="font-editorial text-2xl font-semibold text-[#1F1219] group-hover:text-[#D8005F] transition-colors leading-snug">
                          {post.title}
                        </h2>
                      </button>
                      <p className="text-sm text-[#593F4C] line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#FAECF2] flex items-center justify-between text-xs">
                      <span className="text-[#6E4F5E]">By {post.authorName}</span>
                      <button
                        type="button"
                        onClick={() => onSelectPost(post.id)}
                        className="font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
                      >
                        Read Full Story
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
