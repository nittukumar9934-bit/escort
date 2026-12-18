import {
  Briefcase,
  ChevronRight,
  Clock,
  MapPin,
  MessageSquare,
  Pencil,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { DEFAULT_SITE_CONFIG, REGIONAL_LOCATIONS } from '../data/showcaseCatalog';
import { VALID_DIVISIONS } from '../lib/validators';
import type { CitySlug, SiteFooterConfig } from '../types/modeling';
import type { FooterTopic } from './FooterInfoModal';
import type { AppRoute } from './Navbar';

interface FooterProps {
  footerConfig?: SiteFooterConfig;
  isAuthorizedAdmin?: boolean;
  onNavigate: (route: AppRoute) => void;
  onVisitCity: (citySlug: CitySlug) => void;
  onOpenBooking: () => void;
  onOpenFooterTopic?: (topic: FooterTopic) => void;
  onAdminEditFooter?: () => void;
}

export function Footer({
  footerConfig = DEFAULT_SITE_CONFIG.footer,
  isAuthorizedAdmin = false,
  onNavigate,
  onVisitCity,
  onOpenBooking,
  onOpenFooterTopic,
  onAdminEditFooter,
}: FooterProps) {
  const trustIcons = [
    <Briefcase key="b" className="w-4 h-4 text-[#34D399] shrink-0" />,
    <ShieldCheck key="s" className="w-4 h-4 text-[#FF4F9A] shrink-0" />,
    <Clock key="c" className="w-4 h-4 text-[#FFE270] shrink-0" />,
    <Star key="st" className="w-4 h-4 text-[#FBBF24] shrink-0" />,
  ];

  return (
    <footer className="bg-[#0B0D18] text-white">
      {/* Top Pre-Footer Dark Navy CTA Band */}
      <div className="bg-gradient-to-b from-[#181E38] to-[#111528] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#FF7AB4]">
              {footerConfig.preFooterEyebrow}
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {footerConfig.preFooterHeading}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              {footerConfig.preFooterDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{footerConfig.preFooterCallLabel}</span>
            </button>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#15803D] text-white hover:bg-[#166534] shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{footerConfig.preFooterBriefLabel}</span>
            </button>
            {isAuthorizedAdmin && onAdminEditFooter && (
              <button
                type="button"
                onClick={onAdminEditFooter}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-semibold bg-white/10 border border-white/25 text-white hover:bg-white hover:text-[#1F1219] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Footer</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4-Column Trust Strip */}
      <div className="bg-[#0F1324] border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-medium text-white/90">
          {footerConfig.trustStrip.map((label, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              {trustIcons[idx % trustIcons.length]}
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Column Main Footer Directory */}
      <div className="max-w-[1280px] mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Column 1: Brand & HQ */}
        <div className="lg:col-span-4 space-y-4">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="inline-flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full border border-[#FF4F9A]/50 bg-[#D8005F]/20 text-[#FF4F9A] inline-flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-editorial text-2xl font-bold tracking-tight text-white">
              {footerConfig.brandNamePrefix}
              <span className="text-[#FF4F9A]">{footerConfig.brandNameAccent}</span>
            </span>
          </button>

          <p className="text-[11px] font-semibold tracking-widest uppercase text-[#FF4F9A]">
            {footerConfig.brandSubtitle}
          </p>

          <p className="text-sm text-white/70 leading-relaxed max-w-sm">
            {footerConfig.brandDescription}
          </p>

          <div className="space-y-2 pt-2 text-xs text-white/75">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#FF4F9A] shrink-0" />
              <span>{footerConfig.hqAddress}</span>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 text-[#FF7AB4] hover:text-white transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span>{footerConfig.contactDeskLabel}</span>
            </button>
          </div>
        </div>

        {/* Column 2: Profile Types / Divisions */}
        <div className="lg:col-span-3 space-y-4">
          <p className="text-xs font-bold tracking-wider uppercase text-white">
            Profile Types
          </p>
          <ul className="space-y-2.5 text-sm text-white/75">
            {VALID_DIVISIONS.map((div) => (
              <li key={div}>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'home' })}
                  className="w-full flex items-center justify-between gap-2 hover:text-[#FF7AB4] transition-colors cursor-pointer text-left"
                >
                  <span>{div}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="text-xs font-semibold text-[#FF4F9A] hover:text-[#FF8DC0] cursor-pointer"
          >
            Explore All Listings
          </button>
        </div>

        {/* Column 3: Prime Regional Locations (All 8 State/City Pages) */}
        <div className="lg:col-span-3 space-y-4">
          <p className="text-xs font-bold tracking-wider uppercase text-white">
            Prime Locations
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            {REGIONAL_LOCATIONS.map((loc) => (
              <li key={loc.slug}>
                <button
                  type="button"
                  onClick={() => onVisitCity(loc.slug)}
                  className="w-full flex items-center justify-between gap-2 hover:text-[#FF7AB4] transition-colors cursor-pointer text-left"
                >
                  <span>{loc.cityName}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'locations' })}
            className="text-xs font-semibold text-[#FF4F9A] hover:text-[#FF8DC0] cursor-pointer"
          >
            Browse All 8 Cities
          </button>
        </div>

        {/* Column 4: Platform & Editorial */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-xs font-bold tracking-wider uppercase text-white">
            Agency &amp; Journal
          </p>
          <ul className="space-y-2.5 text-sm text-white/75">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'home' })}
                className="w-full flex items-center justify-between gap-2 hover:text-[#FF7AB4] transition-colors cursor-pointer text-left"
              >
                <span>National Roster</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'locations' })}
                className="w-full flex items-center justify-between gap-2 hover:text-[#FF7AB4] transition-colors cursor-pointer text-left"
              >
                <span>Studio Directory</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'blog' })}
                className="w-full flex items-center justify-between gap-2 hover:text-[#FF7AB4] transition-colors cursor-pointer text-left"
              >
                <span>Editorial Blog</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full flex items-center justify-between gap-2 hover:text-[#FF7AB4] transition-colors cursor-pointer text-left"
              >
                <span>Contact Desk</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Policy, Support & Privacy Preferences Row */}
      <div className="border-t border-white/10 py-4 px-6 bg-[#090B14]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2.5 text-xs text-white/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            {(
              [
                ['support', 'Support'],
                ['status', 'System status'],
                ['careers', 'Careers'],
                ['terms', 'Terms of Use'],
                ['security', 'Report Security Issues'],
                ['privacy', 'Privacy Policy'],
              ] as const
            ).map(([topicKey, label]) => (
              <button
                key={topicKey}
                type="button"
                onClick={() => onOpenFooterTopic?.(topicKey)}
                className="hover:text-[#FF7AB4] transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenFooterTopic?.('cookies')}
            className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <svg
              viewBox="0 0 30 14"
              className="w-[30px] h-[14px] shrink-0"
              role="img"
              aria-label="Privacy choices icon"
            >
              <rect x="0.5" y="0.5" width="29" height="13" rx="6.5" fill="#0066FF" stroke="#0066FF" />
              <path
                d="M7 1.5h8.2L12.6 12.5H7A5.5 5.5 0 0 1 7 1.5Z"
                fill="#FFFFFF"
              />
              <path
                d="M5.4 7.2 7.2 9l3.3-3.7"
                fill="none"
                stroke="#0066FF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m18.5 4.7 4 4.6m0-4.6-4 4.6"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Cookie Preferences</span>
          </button>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-5 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <span>{footerConfig.copyrightText}</span>
          <div className="flex flex-wrap items-center gap-3">
            <span>{footerConfig.regionsSummary}</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'admin' })}
              className="text-white/45 hover:text-white transition-colors cursor-pointer"
            >
              Studio Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
