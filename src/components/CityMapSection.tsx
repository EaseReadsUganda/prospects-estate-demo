import { useState, useEffect } from 'react';
import { Heart, ArrowUpRight, X, MessageCircle } from 'lucide-react';
import {
  IMAGES,
  KAMPALA_AREAS,
  PROPERTIES,
  buildWhatsAppUrl,
  type AreaId,
  type PropertyListing,
} from '../data/realEstateData';
import { ResilientImage } from './ResilientImage';

interface CityMapSectionProps {
  activeArea: AreaId;
  onSelectArea: (area: AreaId) => void;
  onSelectProperty: (property: PropertyListing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function CityMapSection({
  activeArea,
  onSelectArea,
  onSelectProperty,
  savedIds,
  onToggleSave,
}: CityMapSectionProps) {
  const areaProperties = PROPERTIES.filter((p) => p.area === activeArea);
  const currentAreaInfo =
    KAMPALA_AREAS.find((a) => a.id === activeArea) ?? KAMPALA_AREAS[0];

  const [selectedPinId, setSelectedPinId] = useState<string | null>(
    areaProperties[0]?.id ?? null
  );

  useEffect(() => {
    const firstInArea = PROPERTIES.find((p) => p.area === activeArea);
    setSelectedPinId(firstInArea?.id ?? null);
  }, [activeArea]);

  const activePinProperty =
    areaProperties.find((p) => p.id === selectedPinId) ?? areaProperties[0] ?? null;

  return (
    <section
      id="areas"
      aria-label="Areas served across Kampala"
      className="relative w-full bg-[#1F2C33] overflow-hidden"
    >
      <div className="relative w-full h-[640px] sm:h-[650px] lg:h-[700px]">
        {/* Aerial Cityscape Background */}
        <ResilientImage
          src={IMAGES.aerialCityMap}
          alt={`Areas served across Kampala — ${currentAreaInfo.fullLabel}`}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${currentAreaInfo.mapFocus}`}
        />

        {/* Subtle Top & Bottom Gradient Scrims for Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/55 pointer-events-none"
        />

        {/* Top-Left Area Context Header */}
        <div className="absolute top-4 left-4 right-4 sm:right-auto sm:top-8 sm:left-8 lg:left-12 z-20 pointer-events-none">
          <div className="bg-black/50 backdrop-blur-md text-white px-4 py-3 rounded-xl border border-white/15 max-w-full sm:max-w-sm">
            <p className="text-[11px] text-white/80 tracking-wide">
              Areas served across Kampala
            </p>
            <p className="font-serif text-2xl sm:text-[26px] leading-tight mt-0.5">
              {currentAreaInfo.fullLabel}
            </p>
            <p className="text-[12px] text-white/80 mt-1 line-clamp-2">
              {currentAreaInfo.description}
            </p>
          </div>
        </div>

        {/* Interactive Floating Range Pins */}
        <div className="absolute inset-0 z-10 max-w-[1440px] mx-auto">
          {areaProperties.map((property) => {
            const isSelected = activePinProperty?.id === property.id;
            return (
              <div
                key={property.id}
                style={{
                  left: `${property.mapCoords.x}%`,
                  top: `${property.mapCoords.y}%`,
                }}
                className="hidden sm:block absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPinId(property.id)}
                  aria-pressed={isSelected}
                  aria-label={`${property.priceRangeLabel}, ${property.title} in ${property.locationLabel}`}
                  className="group flex flex-col items-center cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium tabular-nums whitespace-nowrap transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,0.28)] ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-white scale-105 ring-2 ring-white'
                        : 'bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white hover:scale-105'
                    }`}
                  >
                    {property.priceRangeLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 w-2.5 h-2.5 rounded-full border-2 shadow-sm transition-transform duration-200 ${
                      isSelected
                        ? 'bg-[#1A1A1A] border-white scale-125'
                        : 'bg-white border-white/80 group-hover:scale-110'
                    }`}
                  />
                </button>
              </div>
            );
          })}

          {/* Crisp Floating Property Preview Card (responsive on 390px mobile + desktop) */}
          {activePinProperty && (
            <div className="absolute left-4 right-4 sm:left-auto sm:right-8 lg:right-12 bottom-[104px] sm:bottom-auto sm:top-8 z-30 sm:w-[280px] bg-white rounded-2xl p-3 shadow-[0_18px_45px_rgba(0,0,0,0.28)] border border-black/5">
              <div className="relative aspect-[16/9] sm:aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#F5F5F4]">
                <ResilientImage
                  src={activePinProperty.image}
                  alt={activePinProperty.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onToggleSave(activePinProperty.id)}
                  aria-label={
                    savedIds.includes(activePinProperty.id)
                      ? 'Remove from saved listings'
                      : 'Save listing'
                  }
                  className="absolute top-2 left-2 w-9 h-9 rounded-full bg-white/92 hover:bg-white text-[#1A1A1A] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      savedIds.includes(activePinProperty.id)
                        ? 'fill-[#1A1A1A] text-[#1A1A1A]'
                        : 'text-[#1A1A1A]'
                    }`}
                    strokeWidth={1.7}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPinId(null)}
                  aria-label="Close preview card"
                  className="hidden sm:flex absolute top-2 right-2 w-8 h-8 rounded-full bg-white/92 hover:bg-white text-[#1A1A1A] items-center justify-center shadow-sm transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-3 px-1">
                <div className="font-serif text-[26px] leading-none font-normal text-[#1A1A1A] tabular-nums">
                  {activePinProperty.priceRangeLabel}
                </div>
                <p className="text-[13px] font-medium text-[#1A1A1A] mt-1.5">
                  {activePinProperty.title}
                </p>
                <p className="text-[11.5px] text-[#6B6B6B] mt-1">
                  {activePinProperty.specPrimary} · {activePinProperty.locationLabel}
                </p>
                <p className="text-[11px] text-[#737373] mt-1">
                  Illustrative example — confirm availability on WhatsApp
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Calvin, I would like to confirm current availability for ${activePinProperty.title} (${activePinProperty.priceRangeLabel}) in ${activePinProperty.locationLabel}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#1A1A1A] hover:bg-black text-white text-[12px] font-medium transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProperty(activePinProperty)}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-neutral-200 hover:border-[#1A1A1A] text-[#1A1A1A] text-[12px] font-medium transition-colors cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom-Centered 6-Area Kampala Selector Strip */}
        <div className="absolute bottom-4 sm:bottom-7 left-0 right-0 z-20 px-4 sm:px-8">
          <div className="max-w-4xl mx-auto">
            <div
              role="tablist"
              aria-label="Select Kampala area"
              className="flex sm:grid sm:grid-cols-6 gap-2 overflow-x-auto no-scrollbar py-1"
            >
              {KAMPALA_AREAS.map((area) => {
                const isActive = activeArea === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectArea(area.id)}
                    className={`min-w-[118px] sm:min-w-0 min-h-[54px] rounded-xl px-3 py-2.5 text-center transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive
                        ? 'bg-white text-[#1A1A1A] shadow-[0_8px_24px_rgba(0,0,0,0.22)]'
                        : 'bg-[#292826]/70 hover:bg-[#292826]/86 backdrop-blur-md text-white border border-white/15'
                    }`}
                  >
                    <span className="block text-[13px] font-medium leading-tight whitespace-nowrap">
                      {area.name}
                    </span>
                    <span
                      className={`block text-[10.5px] mt-0.5 truncate ${
                        isActive ? 'text-[#6B6B6B]' : 'text-white/75'
                      }`}
                    >
                      {area.focusLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
