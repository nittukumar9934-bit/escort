import { ArrowRight, Calendar, MapPin, PhoneCall } from 'lucide-react';
import type { ModelProfile } from '../types/modeling';
import { EditorialImage } from './EditorialImage';

interface ModelCardProps {
  model: ModelProfile;
  onSelect: (model: ModelProfile) => void;
  onBookModel?: (model: ModelProfile) => void;
  onCityClick?: (citySlug: ModelProfile['citySlug']) => void;
}

export function ModelCard({
  model,
  onSelect,
  onBookModel,
  onCityClick,
}: ModelCardProps) {
  return (
    <article className="group bg-white border border-[#F4D6E4] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch transition-colors hover:border-[#D8005F] shadow-2xs">
      {/* Left Side Portrait */}
      <button
        type="button"
        onClick={() => onSelect(model)}
        className="relative w-full sm:w-48 md:w-52 shrink-0 aspect-[3/4] rounded-xl overflow-hidden bg-[#FFF5F9] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8005F]"
      >
        <EditorialImage
          src={model.imageUrl}
          alt={`${model.fullName} — ${model.division} model in ${model.cityLabel}`}
          fallbackTitle={model.fullName}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      {/* Right Side Content, Address & Actions */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-4 py-1">
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onSelect(model)}
            className="text-left cursor-pointer block"
          >
            <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold text-[#1F1219] leading-snug group-hover:text-[#D8005F] transition-colors">
              Professional{' '}
              <span className="text-[#D8005F]">
                {model.division} Model in {model.cityLabel}
              </span>{' '}
              — {model.fullName}
            </h3>
          </button>

          {/* Clean Unboxed Metadata & Studio Address */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E4F5E]">
            <span className="inline-flex items-center gap-1 font-semibold text-[#D8005F]">
              <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
              {onCityClick ? (
                <button
                  type="button"
                  onClick={() => onCityClick(model.citySlug)}
                  className="hover:underline cursor-pointer"
                >
                  {model.cityLabel}
                </button>
              ) : (
                <span>{model.cityLabel}</span>
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span>{model.division}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{model.heightCm} cm</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{model.measurements}</span>
            <span aria-hidden="true">·</span>
            <span>{model.availability}</span>
          </div>

          <p className="text-sm sm:text-[15px] text-[#4A323E] leading-relaxed line-clamp-3">
            {model.bioDetails}
          </p>

          <p className="text-xs text-[#6E4F5E] truncate">
            Studio Address:{' '}
            <span className="text-[#1F1219] font-medium">{model.studioAddress}</span>
          </p>
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => (onBookModel ? onBookModel(model) : onSelect(model))}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            onClick={() => (onBookModel ? onBookModel(model) : onSelect(model))}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#182235] text-white hover:bg-[#263552] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Request Shoot</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(model)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold border border-[#D8005F] bg-white text-[#D8005F] hover:bg-[#FFF5F9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>View Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
