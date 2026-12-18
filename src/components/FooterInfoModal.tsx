import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export type FooterTopic =
  | 'support'
  | 'status'
  | 'careers'
  | 'terms'
  | 'security'
  | 'privacy'
  | 'cookies';

interface FooterInfoModalProps {
  topic: FooterTopic | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

const COOKIE_STORAGE_KEY = 'kavya_cookie_preferences_v1';

export function FooterInfoModal({
  topic,
  onClose,
  onOpenBooking,
}: FooterInfoModalProps) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as { analytics?: boolean };
        if (typeof parsed.analytics === 'boolean') {
          setAnalyticsEnabled(parsed.analytics);
        }
      }
    } catch {
      // Ignore storage read errors
    }
    setSavedNotice(false);
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  const saveCookiePrefs = () => {
    try {
      localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({ essential: true, analytics: analyticsEnabled, updatedAt: new Date().toISOString() })
      );
      setSavedNotice(true);
    } catch {
      setSavedNotice(true);
    }
  };

  const CONTENT: Record<
    Exclude<FooterTopic, 'cookies'>,
    { eyebrow: string; title: string; paragraphs: string[]; actionLabel?: string }
  > = {
    support: {
      eyebrow: 'Studio Support',
      title: 'Client & Talent Support Desk',
      paragraphs: [
        'Our booking coordinators assist creative directors, production houses, and represented models Monday through Saturday from 10:30 AM to 7:00 PM IST.',
        'For urgent call-sheet updates, comp-card requests, or studio address confirmations across Noida, Delhi, Gurugram, Mumbai, Hyderabad, Bengaluru, Gujarat, and Kolkata, submit a brief directly to our casting desk.',
      ],
      actionLabel: 'Contact Casting Desk',
    },
    status: {
      eyebrow: 'Platform Availability',
      title: 'System Status & Directory Access',
      paragraphs: [
        'Public talent directories, regional city showcase pages, editorial journal articles, and booking brief workflows are active across all eight regional hubs.',
        'Database records sync through managed cloud storage with cached starter showcase fallbacks so agency rosters remain accessible during high-traffic fashion weeks.',
      ],
    },
    careers: {
      eyebrow: 'Join Kavya Atelier',
      title: 'Careers & Model Representation',
      paragraphs: [
        'We welcome applications from fashion editorial, runway, commercial, and bridal & couture models across our eight regional studio hubs, as well as casting coordinators and booking assistants.',
        'Prospective talent may submit unretouched daylight polaroids, current measurements in centimeters, and city availability via our studio booking desk.',
      ],
      actionLabel: 'Submit Representation Inquiry',
    },
    terms: {
      eyebrow: 'Legal Notice',
      title: 'Terms of Use',
      paragraphs: [
        'All model portfolios, measurements, and editorial photographs presented on Kavya Atelier are provided solely for legitimate commercial, runway, print, and brand casting inquiries.',
        'All talent engagements are subject to signed agency call sheets, transparent day rates, and documented campaign usage licenses agreed prior to shoot commencement.',
      ],
    },
    security: {
      eyebrow: 'Responsible Disclosure',
      title: 'Report Security Issues',
      paragraphs: [
        'We take portfolio data protection, authentication controls, and client embargo confidentiality seriously.',
        'If you discover a potential security concern, misconfiguration, or unauthorized access issue, please notify our technical studio desk with reproducible details so we can investigate promptly.',
      ],
      actionLabel: 'Report via Studio Desk',
    },
    privacy: {
      eyebrow: 'Data Protection',
      title: 'Privacy Policy',
      paragraphs: [
        'Kavya Atelier collects only the contact and brief details voluntarily submitted through booking inquiries and authorized administrator sign-in.',
        'Client campaign briefs, unreleased lookbook details, and model studio information are handled strictly for casting coordination and are never sold to third-party data brokers.',
      ],
    },
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#1F1219]/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#F4D6E4] rounded-2xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#FAECF2] pb-4">
          <div className="space-y-1">
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#D8005F]">
              {topic === 'cookies' ? 'Privacy Choices' : CONTENT[topic].eyebrow}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1F1219]">
              {topic === 'cookies' ? 'Cookie Preferences' : CONTENT[topic].title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#F0C8DA] flex items-center justify-center text-[#593F4C] hover:text-[#D8005F] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {topic === 'cookies' ? (
          <div className="space-y-4">
            <p className="text-sm text-[#593F4C] leading-relaxed">
              Manage your privacy and cookie preferences for Kavya Atelier. Strictly necessary session storage remains active to keep navigation and authentication reliable.
            </p>

            <div className="bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#1F1219]">Strictly Necessary</p>
                <p className="text-xs text-[#6E4F5E]">Required for core site navigation and security.</p>
              </div>
              <span className="text-xs font-semibold text-[#15803D]">Always Active</span>
            </div>

            <label className="bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#1F1219]">Performance &amp; Preferences</p>
                <p className="text-xs text-[#6E4F5E]">Remembers filter selections and regional city views.</p>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => {
                  setAnalyticsEnabled(e.target.checked);
                  setSavedNotice(false);
                }}
                className="w-4 h-4 accent-[#D8005F] cursor-pointer"
              />
            </label>

            {savedNotice && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Preferences saved for this browser.</span>
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#593F4C] hover:text-[#1F1219] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={saveCookiePrefs}
                className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-3 text-sm text-[#4A323E] leading-relaxed">
              {CONTENT[topic].paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#593F4C] hover:text-[#1F1219] cursor-pointer"
              >
                Close
              </button>
              {CONTENT[topic].actionLabel && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] cursor-pointer"
                >
                  {CONTENT[topic].actionLabel}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
