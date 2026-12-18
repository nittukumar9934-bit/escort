import { CheckCircle2, Lock, Pencil, ShieldCheck, Sparkles } from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from '../data/showcaseCatalog';
import type { SiteTrustConfig } from '../types/modeling';

interface TrustStandardsSectionProps {
  regionName?: string;
  trustConfig?: SiteTrustConfig;
  onAdminEdit?: () => void;
}

const ICON_PRESETS = [
  { iconBg: 'bg-[#D8005F]', eyebrowColor: 'text-[#D8005F]', Icon: CheckCircle2 },
  { iconBg: 'bg-[#16A34A]', eyebrowColor: 'text-[#15803D]', Icon: ShieldCheck },
  { iconBg: 'bg-[#D8005F]', eyebrowColor: 'text-[#D8005F]', Icon: Sparkles },
  { iconBg: 'bg-[#181E30]', eyebrowColor: 'text-[#181E30]', Icon: Lock },
];

export function TrustStandardsSection({
  regionName = 'India',
  trustConfig,
  onAdminEdit,
}: TrustStandardsSectionProps) {
  const cfg = trustConfig || DEFAULT_SITE_CONFIG.trust;
  const scopeLabel = regionName === 'India' ? 'every production' : `your ${regionName} production`;

  const pillars = cfg.items.map((item, idx) => ({
    ...item,
    description:
      trustConfig || regionName === 'India'
        ? item.description
        : idx === 3
        ? `All unreleased lookbooks, seasonal collections, and casting briefs for ${scopeLabel} remain confidential under agency non-disclosure standards.`
        : item.description,
    ...ICON_PRESETS[idx % ICON_PRESETS.length],
  }));

  return (
    <section
      aria-labelledby="trust-standards-heading"
      className="bg-[#FFF9FB] border-t border-[#F4D6E4] py-16"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(216, 0, 95, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(216, 0, 95, 0.035) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 space-y-10">
        {onAdminEdit && (
          <div className="flex justify-end -mb-6">
            <button
              type="button"
              onClick={onAdminEdit}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FFF0F6] border border-[#D8005F] text-[#D8005F] hover:bg-[#D8005F] hover:text-white transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Trust Cards</span>
            </button>
          </div>
        )}

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D8005F]">
            {cfg.eyebrow}
          </p>
          <h2
            id="trust-standards-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1F1219] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {cfg.headingPrefix}{' '}
            <span className="text-[#D8005F]">{cfg.headingHighlight}</span>
          </h2>
          <p className="text-sm sm:text-base text-[#593F4C]">{cfg.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item) => {
            const Icon = item.Icon;
            return (
              <article
                key={item.title}
                className="bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-8 shadow-xs flex items-start gap-5 hover:border-[#D8005F]/50 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${item.iconBg} text-white flex items-center justify-center shrink-0 mt-1 shadow-xs`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.9} />
                </div>

                <div className="space-y-1.5 min-w-0">
                  <p className={`text-[11px] font-bold tracking-widest uppercase ${item.eyebrowColor}`}>
                    {item.eyebrow}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#1F1219] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#593F4C] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
