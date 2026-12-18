import { ArrowRight, Clock, MapPin, User } from 'lucide-react';
import type { CitySlug, LocationOffice, ModelProfile } from '../types/modeling';

interface LocationsDirectoryPageProps {
  locations: LocationOffice[];
  models: ModelProfile[];
  onVisitCity: (citySlug: CitySlug) => void;
  onBookCity: (citySlug: CitySlug) => void;
}

export function LocationsDirectoryPage({
  locations,
  models,
  onVisitCity,
  onBookCity,
}: LocationsDirectoryPageProps) {
  return (
    <main className="bg-[#FFF5F9] min-h-screen py-12">
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        <div className="max-w-2xl space-y-3 border-b border-[#F4D6E4] pb-8">
          <p className="text-xs font-medium text-[#D8005F]">State &amp; City Studio Directory</p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F1219] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Eight Regional Modeling Divisions &amp; Casting Studios
          </h1>
          <p className="text-base text-[#593F4C] leading-relaxed">
            Select any city or state below to open its dedicated regional talent roster, studio representation address, and local casting schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {locations.map((loc) => {
            const cityModels = models.filter((m) => m.citySlug === loc.slug);
            return (
              <section
                key={loc.slug}
                className="bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#D8005F] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs text-[#7A5969]">
                    <span>
                      {loc.stateName} · {loc.regionTag}
                    </span>
                    <span className="font-mono tabular-nums text-[#D8005F] font-semibold">
                      {cityModels.length} Represented
                    </span>
                  </div>

                  <div>
                    <h2 className="font-editorial text-3xl font-semibold text-[#1F1219]">
                      {loc.cityName}
                    </h2>
                    <p className="text-sm text-[#593F4C] leading-relaxed mt-2">
                      {loc.overview}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#FAECF2] text-xs text-[#3D2632]">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#D8005F]" />
                      <span>{loc.studioAddress}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 shrink-0 text-[#A37B8E]" />
                      <span>{loc.castingHours}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 shrink-0 text-[#A37B8E]" />
                      <span>Regional Coordinator: {loc.coordinatorName}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F4D6E4] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onBookCity(loc.slug)}
                    className="px-4 py-2 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#1F1219] hover:bg-[#FFF5F9] cursor-pointer"
                  >
                    Book in {loc.altLabel || loc.cityName}
                  </button>
                  <button
                    type="button"
                    onClick={() => onVisitCity(loc.slug)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer"
                  >
                    <span>Open {loc.cityName} Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
