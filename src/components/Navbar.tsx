import { useState } from 'react';
import { Calendar, Menu, Sparkles, X } from 'lucide-react';
import { DEFAULT_SITE_CONFIG, REGIONAL_LOCATIONS } from '../data/showcaseCatalog';
import type { CitySlug, SiteHeaderConfig } from '../types/modeling';
import { EditorialImage } from './EditorialImage';

export type AppRoute =
  | { view: 'home' }
  | { view: 'locations' }
  | { view: 'city'; citySlug: CitySlug }
  | { view: 'blog'; postId?: string }
  | { view: 'admin' };

interface NavbarProps {
  route: AppRoute;
  headerConfig?: SiteHeaderConfig;
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: () => void;
}

export function Navbar({
  route,
  headerConfig = DEFAULT_SITE_CONFIG.header,
  onNavigate,
  onOpenBooking,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (next: AppRoute) => {
    setMobileOpen(false);
    onNavigate(next);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#D8005F] text-white shadow-sm">
      <div className="max-w-[1320px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Optional Custom Logo */}
        <button
          type="button"
          onClick={() => go({ view: 'home' })}
          className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <span className="w-8 h-8 rounded-full bg-white text-[#D8005F] inline-flex items-center justify-center shrink-0 overflow-hidden">
            {headerConfig.logoImageUrl ? (
              <EditorialImage
                src={headerConfig.logoImageUrl}
                alt={headerConfig.brandName}
                fallbackTitle={headerConfig.brandName}
                className="w-full h-full object-cover"
              />
            ) : (
              <Sparkles className="w-4 h-4" strokeWidth={2.2} />
            )}
          </span>
          <span className="font-editorial text-2xl font-bold tracking-tight">
            {headerConfig.brandName}
          </span>
        </button>

        {/* Zone 2: Centered crisp white single-line public navigation links (Admin link hidden) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-semibold"
        >
          <button
            type="button"
            onClick={() => go({ view: 'home' })}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              route.view === 'home'
                ? 'text-[#FFE270] border-b-2 border-[#FFE270]'
                : 'text-white/95 hover:text-[#FFE270]'
            }`}
          >
            {headerConfig.navRosterLabel}
          </button>
          <button
            type="button"
            onClick={() => go({ view: 'locations' })}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              route.view === 'locations' || route.view === 'city'
                ? 'text-[#FFE270] border-b-2 border-[#FFE270]'
                : 'text-white/95 hover:text-[#FFE270]'
            }`}
          >
            {headerConfig.navCitiesLabel}
          </button>
          <button
            type="button"
            onClick={() => go({ view: 'blog' })}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              route.view === 'blog'
                ? 'text-[#FFE270] border-b-2 border-[#FFE270]'
                : 'text-white/95 hover:text-[#FFE270]'
            }`}
          >
            {headerConfig.navBlogLabel}
          </button>
        </nav>

        {/* Zone 3: Crisp white rounded CTA button on the pink header */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold bg-white text-[#D8005F] hover:bg-[#FFF0F6] shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>{headerConfig.ctaLabel}</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/15 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/20 bg-white text-[#1F1219] px-6 py-5 space-y-5 max-h-[80vh] overflow-y-auto shadow-lg">
          <div className="grid grid-cols-3 gap-2.5 text-sm font-semibold">
            <button
              type="button"
              onClick={() => go({ view: 'home' })}
              className="text-center py-2.5 px-3 bg-[#FFF5F9] border border-[#F4D6E4] text-[#1F1219] rounded-lg cursor-pointer"
            >
              {headerConfig.navRosterLabel}
            </button>
            <button
              type="button"
              onClick={() => go({ view: 'locations' })}
              className="text-center py-2.5 px-3 bg-[#FFF5F9] border border-[#F4D6E4] text-[#1F1219] rounded-lg cursor-pointer"
            >
              {headerConfig.navCitiesLabel}
            </button>
            <button
              type="button"
              onClick={() => go({ view: 'blog' })}
              className="text-center py-2.5 px-3 bg-[#FFF5F9] border border-[#F4D6E4] text-[#1F1219] rounded-lg cursor-pointer"
            >
              {headerConfig.navBlogLabel}
            </button>
          </div>

          <div className="pt-3 border-t border-[#F4D6E4]">
            <p className="text-xs font-medium text-[#7A5969] mb-3">Regional Pages</p>
            <div className="grid grid-cols-2 gap-2">
              {REGIONAL_LOCATIONS.map((loc) => (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => go({ view: 'city', citySlug: loc.slug })}
                  className="text-left text-xs py-2 px-2.5 text-[#3D2632] hover:bg-[#FFF5F9] rounded-md truncate cursor-pointer"
                >
                  {loc.cityName}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3 rounded-full text-sm font-bold bg-[#D8005F] text-white cursor-pointer"
          >
            {headerConfig.ctaLabel}
          </button>
        </div>
      )}
    </header>
  );
}
