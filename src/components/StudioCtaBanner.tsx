import { MessageSquare, Pencil, PhoneCall } from 'lucide-react';
import type { SiteCtaBannerConfig } from '../types/modeling';

interface StudioCtaBannerProps {
  regionName: string;
  studioAddress?: string;
  bannerConfig?: SiteCtaBannerConfig;
  onOpenBooking: () => void;
  onExploreCities?: () => void;
  onAdminEdit?: () => void;
}

export function StudioCtaBanner({
  regionName,
  studioAddress,
  bannerConfig,
  onOpenBooking,
  onExploreCities,
  onAdminEdit,
}: StudioCtaBannerProps) {
  const eyebrow = bannerConfig?.eyebrow || 'Your Creative Success Is Our Priority';
  const headingPrefix =
    bannerConfig?.headingPrefix || `Ready to Work with ${regionName}’s`;
  const headingHighlight =
    bannerConfig?.headingHighlight || 'Top Modeling Talent?';
  const description =
    bannerConfig?.description ||
    `Get in touch with Kavya Atelier ${regionName} for model bookings, talent casting, and production inquiries. Our regional team is available to assist you with availability, comp cards, and shoot requirements.`;
  const primaryBtn = bannerConfig?.primaryButtonLabel || 'Book Studio Call';
  const secondaryBtn = bannerConfig?.secondaryButtonLabel || 'Send Casting Brief';
  const tagline = bannerConfig?.bottomTagline || studioAddress;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#C80052] via-[#E00060] to-[#BD004D] text-white py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[380px] h-[380px] text-white/10 pointer-events-none"
        fill="none"
      >
        <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-6 text-center space-y-6">
        {onAdminEdit && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onAdminEdit}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 border border-white/40 text-white hover:bg-white hover:text-[#D8005F] transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Pink Banner</span>
            </button>
          </div>
        )}

        <p className="text-xs font-semibold tracking-widest uppercase text-[#FFE270]">
          {eyebrow}
        </p>

        <h2
          className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight"
          style={{ textWrap: 'balance' }}
        >
          {headingPrefix}{' '}
          <span className="text-[#FFE270]">{headingHighlight}</span>
        </h2>

        <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold bg-white text-[#B80050] hover:bg-[#FFF0F6] shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{primaryBtn}</span>
          </button>

          <button
            type="button"
            onClick={onExploreCities || onOpenBooking}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold bg-[#15803D] text-white hover:bg-[#166534] shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{secondaryBtn}</span>
          </button>
        </div>

        <p className="text-xs text-white/90 pt-1">
          <span className="font-semibold text-[#FFE270]">Connect With Us</span>
          <span aria-hidden="true"> · </span>
          <span>{regionName} Modeling Agency</span>
          {tagline && (
            <>
              <span aria-hidden="true"> · </span>
              <span>{tagline}</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
