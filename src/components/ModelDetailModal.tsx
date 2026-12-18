import { useEffect } from 'react';
import { MapPin, X } from 'lucide-react';
import type { CitySlug, ModelProfile } from '../types/modeling';
import { EditorialImage } from './EditorialImage';

interface ModelDetailModalProps {
  model: ModelProfile | null;
  onClose: () => void;
  onBookModel: (model: ModelProfile) => void;
  onVisitCity: (citySlug: CitySlug) => void;
}

export function ModelDetailModal({
  model,
  onClose,
  onBookModel,
  onVisitCity,
}: ModelDetailModalProps) {
  useEffect(() => {
    if (!model) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [model, onClose]);

  if (!model) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${model.fullName} Comp Card`}
      className="fixed inset-0 z-50 bg-[#2D0819]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#F4D6E4] rounded-2xl max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 bg-[#FFF5F9] aspect-[3/4] md:aspect-auto md:h-full max-h-[540px] md:max-h-none overflow-hidden">
          <EditorialImage
            src={model.imageUrl}
            alt={model.fullName}
            fallbackTitle={model.fullName}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#7A5969]">
                  <span className="text-[#D8005F] font-medium">{model.division}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onVisitCity(model.citySlug);
                    }}
                    className="hover:text-[#D8005F] underline decoration-[#F0C8DA] underline-offset-2 cursor-pointer"
                  >
                    {model.cityLabel}
                  </button>
                  <span aria-hidden="true">·</span>
                  <span>{model.availability}</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219]">
                  {model.fullName}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close comp card"
                onClick={onClose}
                className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[#F4D6E4] bg-[#FFF5F9] text-[#1F1219] hover:bg-[#FCE8F0] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[#F4D6E4]">
              <div>
                <p className="text-xs text-[#7A5969]">Height</p>
                <p className="font-mono text-sm tabular-nums text-[#1F1219] mt-0.5">
                  {model.heightCm} cm
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A5969]">Measurements</p>
                <p className="font-mono text-sm tabular-nums text-[#1F1219] mt-0.5">
                  {model.measurements}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A5969]">Shoe Size</p>
                <p className="font-mono text-sm tabular-nums text-[#1F1219] mt-0.5">
                  {model.shoeSize}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A5969]">Hair</p>
                <p className="text-sm text-[#1F1219] mt-0.5">{model.hairColor}</p>
              </div>
              <div>
                <p className="text-xs text-[#7A5969]">Eyes</p>
                <p className="text-sm text-[#1F1219] mt-0.5">{model.eyeColor}</p>
              </div>
              <div>
                <p className="text-xs text-[#7A5969]">Division</p>
                <p className="text-sm text-[#1F1219] mt-0.5">{model.division}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[#7A5969]">Portfolio &amp; Credits</p>
              <p className="text-sm text-[#3D2632] leading-relaxed whitespace-pre-line">
                {model.bioDetails}
              </p>
            </div>

            <div className="space-y-1.5 bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl p-4">
              <p className="text-xs font-medium text-[#7A5969]">
                Studio &amp; Representation Address
              </p>
              <div className="flex items-start gap-2 text-sm text-[#1F1219]">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#D8005F]" strokeWidth={1.6} />
                <span>{model.studioAddress}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F4D6E4] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onVisitCity(model.citySlug);
              }}
              className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#1F1219] hover:bg-[#FFF5F9] transition-colors cursor-pointer"
            >
              View {model.cityLabel} Roster
            </button>
            <button
              type="button"
              onClick={() => onBookModel(model)}
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer"
            >
              Request Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
