import { Lock, Pencil, PhoneCall, ShieldCheck } from 'lucide-react';
import type {
  LocationOffice,
  ModelProfile,
  SiteSpotlightConfig,
} from '../types/modeling';
import { EditorialImage } from './EditorialImage';

interface AgencySpotlightSectionProps {
  titleCity: string;
  office?: LocationOffice;
  featuredModel: ModelProfile;
  totalModelsCount: number;
  spotlightConfig?: SiteSpotlightConfig;
  onSelectModel: (model: ModelProfile) => void;
  onOpenBooking: () => void;
  onAdminEdit?: () => void;
}

export function AgencySpotlightSection({
  titleCity,
  office,
  featuredModel,
  totalModelsCount,
  spotlightConfig,
  onSelectModel,
  onOpenBooking,
  onAdminEdit,
}: AgencySpotlightSectionProps) {
  const useCustomConfig = !office && spotlightConfig;
  const portraitSrc = useCustomConfig && spotlightConfig.overrideImageUrl
    ? spotlightConfig.overrideImageUrl
    : featuredModel.imageUrl;

  const eyebrowText = useCustomConfig
    ? spotlightConfig.eyebrow
    : 'Premier Modeling Agency';
  const headingPrefix = useCustomConfig
    ? spotlightConfig.headingPrefix
    : `${titleCity} Modeling Agency with`;
  const headingHighlight = useCustomConfig
    ? spotlightConfig.headingHighlight
    : 'Verified Models & Direct Studio Contact.';

  const card1Value = useCustomConfig ? spotlightConfig.card1Value : '100%';
  const card1Label = useCustomConfig
    ? spotlightConfig.card1Label
    : 'Professional & Direct Studio Booking';
  const card2Value = useCustomConfig ? spotlightConfig.card2Value : 'Verified';
  const card2Label = useCustomConfig
    ? spotlightConfig.card2Label
    : 'Authentic Profiles & Real Portfolios';
  const hoursLine = office
    ? office.castingHours
    : useCustomConfig
    ? spotlightConfig.deskHoursLabel
    : 'Mon – Sat · 10:30 AM – 7:00 PM';
  const contactBtnLabel = useCustomConfig
    ? spotlightConfig.contactButtonLabel
    : 'Contact Studio Desk';

  return (
    <section
      className="bg-white border-b border-[#F4D6E4] py-14 sm:py-16 relative"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(216, 0, 95, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(216, 0, 95, 0.035) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {onAdminEdit && (
          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={onAdminEdit}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FFF0F6] border border-[#D8005F] text-[#D8005F] hover:bg-[#D8005F] hover:text-white transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Spotlight &amp; Image</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Side: Pink-Framed Featured Model Portrait */}
          <div className="md:col-span-5 lg:col-span-4 flex">
            <button
              type="button"
              onClick={() => onSelectModel(featuredModel)}
              className="group relative w-full min-h-[420px] md:min-h-[480px] aspect-[3/4] md:aspect-auto rounded-2xl border-2 border-[#D8005F] overflow-hidden bg-[#FFF5F9] text-left shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8005F]"
            >
              <EditorialImage
                src={portraitSrc}
                alt={`${featuredModel.fullName} — ${featuredModel.division} model in ${featuredModel.cityLabel}`}
                fallbackTitle={featuredModel.fullName}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1F0813]/90 via-[#1F0813]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 space-y-1.5 text-white">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#FF8DC0]">
                  Verified {featuredModel.division} Model
                </p>
                <p className="font-editorial text-3xl font-semibold leading-tight">
                  {featuredModel.fullName}
                </p>
                <p className="text-xs text-white/85 font-mono tabular-nums">
                  {featuredModel.cityLabel} · {featuredModel.heightCm} cm · {featuredModel.measurements}
                </p>
              </div>
            </button>
          </div>

          {/* Right Side: Editorial Content + Contact/Booking Cards immediately beside image */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-between gap-7 py-1">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D8005F]">
                {eyebrowText}
              </p>

              <h2
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1F1219] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {headingPrefix}{' '}
                <span className="text-[#D8005F]">{headingHighlight}</span>
              </h2>

              <div className="space-y-3.5 text-sm sm:text-base text-[#4A323E] leading-relaxed">
                <p>
                  {useCustomConfig ? (
                    spotlightConfig.paragraph1
                  ) : (
                    <>
                      Looking for a reliable and professional{' '}
                      <button
                        type="button"
                        onClick={onOpenBooking}
                        className="font-semibold text-[#D8005F] underline decoration-[#F0B3CE] underline-offset-4 hover:text-[#9E0045] cursor-pointer"
                      >
                        modeling agency in {titleCity}
                      </button>
                      ? Through Kavya Atelier, brands and casting producers can connect directly with our studio desk to book verified fashion, editorial, runway, and commercial talent.
                    </>
                  )}
                </p>

                <p>
                  Explore <strong className="font-semibold text-[#1F1219] font-mono tabular-nums">{totalModelsCount}</strong> active{' '}
                  <strong className="font-semibold text-[#1F1219]">
                    {titleCity} models and talent
                  </strong>{' '}
                  featuring verified comp cards, tailoring measurements, and studio representation.{' '}
                  {office ? (
                    <>
                      Visit or contact our regional desk at{' '}
                      <strong className="font-semibold text-[#1F1219]">
                        {office.studioAddress}
                      </strong>{' '}
                      (Coordinator: {office.coordinatorName}).
                    </>
                  ) : (
                    useCustomConfig
                      ? spotlightConfig.paragraph2
                      : 'Representing fashion editorial, commercial shoots, runway presentations, bridal couture, and catalog lookbooks across Noida, Delhi, Gurugram, Mumbai, Hyderabad, Bengaluru, Gujarat, and Kolkata.'
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#D8005F] text-white rounded-2xl p-5 sm:p-6 text-center space-y-1.5 shadow-xs">
                  <div className="w-9 h-9 mx-auto rounded-full bg-white/15 inline-flex items-center justify-center">
                    <Lock className="w-4 h-4 text-white" strokeWidth={1.8} />
                  </div>
                  <p className="font-editorial text-3xl font-semibold tabular-nums">{card1Value}</p>
                  <p className="text-xs font-medium text-white/95">{card1Label}</p>
                </div>

                <div className="bg-[#D8005F] text-white rounded-2xl p-5 sm:p-6 text-center space-y-1.5 shadow-xs">
                  <div className="w-9 h-9 mx-auto rounded-full bg-white/15 inline-flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-white" strokeWidth={1.8} />
                  </div>
                  <p className="font-editorial text-3xl font-semibold">{card2Value}</p>
                  <p className="text-xs font-medium text-white/95">{card2Label}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl px-5 py-3.5">
                <div className="text-xs text-[#4A323E]">
                  <span className="font-semibold text-[#1F1219]">Studio Casting Desk:</span>{' '}
                  {hoursLine}
                </div>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer shrink-0"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{contactBtnLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
