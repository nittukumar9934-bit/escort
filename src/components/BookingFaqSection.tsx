import { useState } from 'react';
import { ArrowRight, Clock, MapPin, Minus, Pencil, Plus, Sparkles } from 'lucide-react';
import type { SiteFaqConfig } from '../types/modeling';

interface BookingFaqSectionProps {
  regionName: string;
  locationLine: string;
  supportHours?: string;
  faqConfig?: SiteFaqConfig;
  onOpenBooking: () => void;
  onAdminEdit?: () => void;
}

interface FaqItem {
  question: string;
  answer: string;
}

function buildRegionalFaqs(regionName: string): FaqItem[] {
  const scopeLabel = regionName === 'India' ? 'India' : regionName;
  return [
    {
      question: `Are Models In ${scopeLabel} Available For Commercial Shoots At Any Time?`,
      answer: `Our ${scopeLabel} roster operates through scheduled studio slots and advance call sheets. Contact our booking desk with your shoot dates and concept brief for rapid confirmation and flexible call times.`,
    },
    {
      question: `How To Book Professional Models In ${scopeLabel}?`,
      answer: `Select a talent profile to review their comp card, measurements, and studio address, then click "Book Now" or "Book Studio Call" to submit your brand brief, shoot date, and usage requirements.`,
    },
    {
      question: `How Do You Contact A Model's Booking Agent Or Studio Coordinator?`,
      answer: `Every regional hub has a dedicated casting coordinator listed on its city page. Use the "Contact Our Team" button to send your production details directly to the ${scopeLabel} desk.`,
    },
    {
      question: `What Categories Of Models Do You Represent In ${scopeLabel}?`,
      answer: `Kavya Atelier represents Runway, Editorial, Commercial, Bridal & Couture, and Print & Lookbook talent across seasonal campaigns, e-commerce catalogs, fashion weeks, and brand films.`,
    },
    {
      question: `How Are Booking Rates & Campaign Licenses Structured?`,
      answer: `Rates depend on shoot duration (half-day, full-day, or multi-day campaigns), usage rights (digital, print, outdoor, or broadcast), and travel requirements. Transparent estimates are shared within 24–48 hours.`,
    },
    {
      question: `Are The Portfolios & Measurements Of ${scopeLabel} Models Verified?`,
      answer: `Yes. All represented profiles undergo studio verification with updated tailoring specs, recent unretouched polaroids, and current city representation details managed in our agency registry.`,
    },
    {
      question: `Can Production Houses Request Custom Shortlists Across Multiple Cities?`,
      answer: `Yes. Alongside ${scopeLabel}, our casting coordinators synchronize talent shortlists across Noida, Delhi, Gurugram, Mumbai, Hyderabad, Bengaluru, Gujarat, and Kolkata for multi-city productions.`,
    },
  ];
}

export function BookingFaqSection({
  regionName,
  locationLine,
  supportHours = 'Mon – Sat · Studio Casting Desk',
  faqConfig,
  onOpenBooking,
  onAdminEdit,
}: BookingFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = faqConfig ? faqConfig.items : buildRegionalFaqs(regionName);
  const agencyLabel = faqConfig?.agencyLabel || 'Model Agency';
  const helpTitle = faqConfig?.helpTitle || 'Need a Little Help?';
  const helpDesc =
    faqConfig?.helpDescription ||
    `Our team can help you navigate the ${regionName} model directory and shortlist the right talent for your shoot.`;
  const displayLocation = faqConfig?.locationLine || locationLine;
  const displayHours = faqConfig?.supportHours || supportHours;
  const contactBtn = faqConfig?.contactButtonLabel || 'Contact Our Team';
  const faqEyebrow = faqConfig?.eyebrow || 'Good To Know';
  const faqHeading = faqConfig?.heading || 'Queries To Know Before Booking';

  return (
    <section
      aria-labelledby="booking-faq-heading"
      className="bg-white border-t border-[#F4D6E4] py-16"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(216, 0, 95, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(216, 0, 95, 0.035) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 space-y-5">
        {onAdminEdit && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onAdminEdit}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FFF0F6] border border-[#D8005F] text-[#D8005F] hover:bg-[#D8005F] hover:text-white transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Help Card &amp; FAQs</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Help Card */}
          <aside className="lg:col-span-4 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#D8005F]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{agencyLabel}</span>
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
            </div>

            <div className="flex flex-col items-center text-center space-y-4 pt-1">
              <div className="relative w-36 h-36 rounded-full bg-gradient-to-b from-[#FFF0F6] to-white border border-[#F7D7E6] flex items-center justify-center shadow-inner">
                <span
                  aria-hidden="true"
                  className="absolute -top-1 right-4 w-2.5 h-2.5 rounded-full bg-[#D8005F]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-2 w-2 h-2 rounded-full bg-[#E8A317]"
                />
                <div className="w-24 h-24 rounded-full bg-white border border-[#F4D6E4] shadow-xs flex items-center justify-center">
                  <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
                    <circle cx="40" cy="40" r="36" fill="#FCE8F0" />
                    <circle cx="40" cy="30" r="11" fill="#D888AC" />
                    <path d="M29 29c0-7 5-12 11-12s11 5 11 12c-3-3-7-4-11-4s-8 1-11 4z" fill="#6D1E42" />
                    <path
                      d="M35 32.5c1.5 1.8 3.2 2.5 5 2.5s3.5-.7 5-2.5"
                      stroke="#6D1E42"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path d="M20 66c2-11 10-18 20-18s18 7 20 18z" fill="#DF8FB3" />
                  </svg>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#1F1219]">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                  <span>Here To Help</span>
                </p>
                <h3 className="font-editorial text-3xl font-semibold text-[#1F1219]">
                  {helpTitle}
                </h3>
                <p className="text-sm text-[#593F4C] leading-relaxed">{helpDesc}</p>
              </div>
            </div>

            <div className="border-t border-[#FAECF2] pt-5 space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#FFF0F6] border border-[#F4D6E4] flex items-center justify-center shrink-0 text-[#D8005F]">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#7A5969]">Location</p>
                  <p className="text-sm font-semibold text-[#1F1219] leading-snug">
                    {displayLocation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#FFF0F6] border border-[#F4D6E4] flex items-center justify-center shrink-0 text-[#D8005F]">
                  <Clock className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#7A5969]">Support</p>
                  <p className="text-sm font-semibold text-[#1F1219] leading-snug">
                    {displayHours}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-[#D8005F] text-white hover:bg-[#B80050] shadow-sm transition-colors cursor-pointer"
            >
              <span>{contactBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </aside>

          {/* Right FAQ Accordion Card */}
          <div className="lg:col-span-8 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-9 shadow-xs">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#FAECF2] pb-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D8005F]">
                  {faqEyebrow}
                </p>
                <h2
                  id="booking-faq-heading"
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219]"
                >
                  {faqHeading}
                </h2>
              </div>

              <span className="px-3.5 py-1.5 rounded-lg border border-[#F4D6E4] bg-[#FFF9FB] text-xs font-mono tabular-nums font-semibold text-[#7A5969]">
                01 — {String(faqs.length).padStart(2, '0')}
              </span>
            </div>

            <div className="divide-y divide-[#FAECF2]">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                const numberLabel = String(idx + 1).padStart(2, '0');
                return (
                  <div key={`${item.question}-${idx}`} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg border text-xs font-mono tabular-nums font-semibold flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'border-[#D8005F] bg-[#FFF0F6] text-[#D8005F]'
                              : 'border-[#F4D6E4] bg-[#FFF9FB] text-[#A37B8E] group-hover:border-[#D8005F] group-hover:text-[#D8005F]'
                          }`}
                        >
                          {numberLabel}
                        </span>
                        <span
                          className={`font-editorial text-xl sm:text-2xl font-semibold leading-snug transition-colors ${
                            isOpen
                              ? 'text-[#D8005F]'
                              : 'text-[#1F1219] group-hover:text-[#D8005F]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#D8005F] text-white'
                            : 'bg-white border border-[#F0C8DA] text-[#593F4C] group-hover:border-[#D8005F] group-hover:text-[#D8005F]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pl-[52px] pr-10 pt-3">
                        <p className="text-sm text-[#593F4C] leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
