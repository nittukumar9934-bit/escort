import { useMemo, useState } from 'react';
import { Filter, Pencil } from 'lucide-react';
import { VALID_DIVISIONS } from '../lib/validators';
import type {
  Division,
  ModelProfile,
  SiteSectionHeadingsConfig,
} from '../types/modeling';
import { EditorialImage } from './EditorialImage';

interface ExclusivePortfolioSectionProps {
  regionLabel: string;
  models: ModelProfile[];
  headings?: SiteSectionHeadingsConfig;
  onSelectModel: (model: ModelProfile) => void;
  onAdminEdit?: () => void;
}

export function ExclusivePortfolioSection({
  regionLabel,
  models,
  headings,
  onSelectModel,
  onAdminEdit,
}: ExclusivePortfolioSectionProps) {
  const [activeDivision, setActiveDivision] = useState<'All' | Division>('All');

  const divisionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: models.length };
    for (const d of VALID_DIVISIONS) counts[d] = 0;
    for (const m of models) {
      counts[m.division] = (counts[m.division] || 0) + 1;
    }
    return counts;
  }, [models]);

  const visibleModels = useMemo(() => {
    if (activeDivision === 'All') return models;
    return models.filter((m) => m.division === activeDivision);
  }, [models, activeDivision]);

  if (models.length === 0) return null;

  const eyebrow = headings?.portfolioEyebrow || 'Exclusive 2027 Portfolio';
  const titlePrefix = headings?.portfolioTitlePrefix || 'Browse Professional';
  const titleHighlight = headings?.portfolioTitleHighlight || `${regionLabel} Models`;
  const titleSuffix = headings?.portfolioTitleSuffix || '· Select from Our Exclusive Portfolios';
  const subtitle =
    headings?.portfolioSubtitle ||
    `Discover our curated roster of professional fashion and commercial models for brand campaigns, editorial shoots, runway, and commercial assignments across ${regionLabel}.`;

  return (
    <section
      className="bg-white border-b border-[#F4D6E4] py-16"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(216, 0, 95, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(216, 0, 95, 0.03) 1px, transparent 1px)',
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
              <span>Edit Section Headings</span>
            </button>
          </div>
        )}

        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D8005F]">
            {eyebrow}
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1F1219] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {titlePrefix}{' '}
            <span className="text-[#D8005F]">{titleHighlight}</span> {titleSuffix}
          </h2>
          <p className="text-sm sm:text-base text-[#593F4C] leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Interactive Filter Bar with Live Tabular Counts */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5969] mr-1">
            <Filter className="w-3.5 h-3.5 text-[#D8005F]" />
            <span>FILTER:</span>
          </span>

          <button
            type="button"
            onClick={() => setActiveDivision('All')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeDivision === 'All'
                ? 'bg-[#D8005F] text-white shadow-xs'
                : 'bg-white border border-[#F0C8DA] text-[#3D2632] hover:border-[#D8005F]'
            }`}
          >
            <span>All Featured</span>
            <span
              className={`font-mono tabular-nums text-[11px] ${
                activeDivision === 'All' ? 'text-white/90' : 'text-[#7A5969]'
              }`}
            >
              {divisionCounts.All}
            </span>
          </button>

          {VALID_DIVISIONS.map((div) => {
            const count = divisionCounts[div] || 0;
            const isActive = activeDivision === div;
            return (
              <button
                key={div}
                type="button"
                onClick={() => setActiveDivision(div)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#D8005F] text-white shadow-xs'
                    : 'bg-white border border-[#F0C8DA] text-[#3D2632] hover:border-[#D8005F]'
                }`}
              >
                <span>{div}</span>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    isActive ? 'text-white/90' : 'text-[#7A5969]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 4-Column Portrait Cards with Dark Navy Footer Strip */}
        {visibleModels.length === 0 ? (
          <div className="bg-[#FFF5F9] border border-[#F4D6E4] rounded-2xl p-10 text-center space-y-3">
            <p className="font-editorial text-2xl text-[#1F1219]">
              No models in the {activeDivision} division for {regionLabel} yet
            </p>
            <button
              type="button"
              onClick={() => setActiveDivision('All')}
              className="px-5 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white cursor-pointer"
            >
              Show All Featured
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleModels.map((model) => (
              <button
                key={model.id}
                type="button"
                onClick={() => onSelectModel(model)}
                className="group bg-white border border-[#F4D6E4] rounded-2xl overflow-hidden flex flex-col text-center hover:border-[#D8005F] transition-all hover:-translate-y-0.5 shadow-2xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8005F]"
              >
                <div className="aspect-[3/4] w-full bg-[#FFF5F9] overflow-hidden">
                  <EditorialImage
                    src={model.imageUrl}
                    alt={`${model.fullName} — ${model.division} model in ${model.cityLabel}`}
                    fallbackTitle={model.fullName}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="w-full bg-[#181E30] px-4 py-4 space-y-1">
                  <p className="font-editorial text-xl font-semibold text-white truncate">
                    {model.fullName}
                  </p>
                  <p className="text-xs font-medium text-[#FFE270] font-mono tabular-nums truncate">
                    {model.cityLabel} · {model.heightCm} cm
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
