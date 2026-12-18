import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { LOCATION_MAP, REGIONAL_LOCATIONS } from '../data/showcaseCatalog';
import type { CitySlug, ModelProfile } from '../types/modeling';

interface BookingModalProps {
  open: boolean;
  initialModel?: ModelProfile | null;
  initialCity?: CitySlug;
  onClose: () => void;
}

export function BookingModal({
  open,
  initialModel,
  initialCity = 'mumbai',
  onClose,
}: BookingModalProps) {
  const [clientName, setClientName] = useState('');
  const [company, setCompany] = useState('');
  const [citySlug, setCitySlug] = useState<CitySlug>(initialModel?.citySlug || initialCity);
  const [talentName, setTalentName] = useState(initialModel?.fullName || '');
  const [shootDate, setShootDate] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setCitySlug(initialModel?.citySlug || initialCity);
      setTalentName(initialModel?.fullName || '');
      setSubmitted(false);
      setCopied(false);
    }
  }, [open, initialModel, initialCity]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const office = LOCATION_MAP[citySlug];
  const briefSummary = [
    `KAVYA ATELIER — CASTING & BOOKING BRIEF`,
    `City / Hub: ${office.cityName} (${office.stateName})`,
    `Studio Desk: ${office.studioAddress}`,
    talentName ? `Requested Talent: ${talentName}` : `Requested Talent: General Roster Call`,
    `Producer / Brand: ${clientName || 'N/A'} — ${company || 'Independent'}`,
    `Tentative Shoot Window: ${shootDate || 'Flexible'}`,
    `Project Notes: ${brief || 'Commercial / Editorial requirement'}`,
  ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Booking & Casting Inquiry"
      className="fixed inset-0 z-50 bg-[#2D0819]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#F4D6E4] rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#D8005F]">Casting &amp; Production Desk</p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1F1219]">
              Book Regional Talent
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[#F4D6E4] bg-[#FFF5F9] text-[#1F1219] hover:bg-[#FCE8F0] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Rohan Mehta"
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                />
              </label>

              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Brand / Production House</span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Atelier / Agency Name"
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Regional Hub</span>
                <select
                  value={citySlug}
                  onChange={(e) => setCitySlug(e.target.value as CitySlug)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                >
                  {REGIONAL_LOCATIONS.map((loc) => (
                    <option key={loc.slug} value={loc.slug}>
                      {loc.cityName} — {loc.stateName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Target Shoot Date</span>
                <input
                  type="date"
                  value={shootDate}
                  onChange={(e) => setShootDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
              <span>Requested Model (optional)</span>
              <input
                type="text"
                value={talentName}
                onChange={(e) => setTalentName(e.target.value)}
                placeholder="Model name or leave blank for casting shortlist"
                className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
              <span>Campaign / Runway Brief</span>
              <textarea
                rows={3}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Usage rights, shoot city, look count, and wardrobe fitting schedule..."
                className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
              />
            </label>

            <div className="bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl p-3.5 text-xs text-[#593F4C] space-y-1">
              <p className="font-semibold text-[#1F1219]">
                {office.cityName} Studio Coordinator: {office.coordinatorName}
              </p>
              <p>{office.studioAddress}</p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#3D2632] hover:bg-[#FFF5F9] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer"
              >
                Prepare Casting Brief
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold text-[#D8005F]">
                Casting Brief Ready for {office.cityName} Desk
              </p>
              <pre className="text-xs text-[#3D2632] font-mono whitespace-pre-wrap leading-relaxed">
                {briefSummary}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border border-[#F0C8DA] bg-white text-[#1F1219] hover:bg-[#FFF5F9] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#D8005F]" /> : <Copy className="w-3.5 h-3.5 text-[#D8005F]" />}
                <span>{copied ? 'Copied Brief' : 'Copy Casting Brief'}</span>
              </button>

              <a
                href={`mailto:casting@kavyaatelier.example?subject=${encodeURIComponent(
                  `Casting Brief — ${office.cityName}${talentName ? ` (${talentName})` : ''}`
                )}&body=${encodeURIComponent(briefSummary)}`}
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors"
              >
                Open in Mail Client
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
