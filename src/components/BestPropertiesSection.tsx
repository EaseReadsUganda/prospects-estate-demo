import { Heart, MessageCircle, RotateCcw, ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  type PropertyCategory,
  type PropertyListing,
} from '../data/realEstateData';
import { ResilientImage } from './ResilientImage';

interface BestPropertiesSectionProps {
  properties: PropertyListing[];
  activeCategory: PropertyCategory;
  onSelectCategory: (category: PropertyCategory) => void;
  hasActiveFilters: boolean;
  filterSummary: string;
  onResetFilters: () => void;
  onSelectProperty: (property: PropertyListing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const CATEGORY_TABS: PropertyCategory[] = [
  'All',
  'Condos',
  'Apartment Blocks',
  'Plots',
  'Homes',
];

export function BestPropertiesSection({
  properties,
  activeCategory,
  onSelectCategory,
  hasActiveFilters,
  filterSummary,
  onResetFilters,
  onSelectProperty,
  savedIds,
  onToggleSave,
}: BestPropertiesSectionProps) {
  return (
    <section id="listings" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="font-serif text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.02] tracking-[-0.02em] font-normal text-[#1A1A1A]">
              Featured <em className="italic font-normal">listings</em>
            </h2>
            <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#5C5C5C] max-w-xl">
              Illustrative examples across Naalya condos, Kyanja apartment blocks, plots, and homes
              — confirm current availability and exact pricing with Calvin Anguria on WhatsApp.
            </p>

            {hasActiveFilters && (
              <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] text-[#5C5C5C]">
                <span>Filter: {filterSummary}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-medium text-[#1A1A1A]">
                  {properties.length} {properties.length === 1 ? 'example' : 'examples'}
                </span>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 text-[#1A1A1A] underline underline-offset-4 hover:text-[#417586] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset filters</span>
                </button>
              </div>
            )}
          </div>

          {/* Interactive Category Tabs */}
          <div className="w-full lg:w-auto overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filter Kampala listings by type"
              className="inline-flex items-center gap-1 p-1 bg-[#F5F5F4] rounded-full"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(tab)}
                    className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-full text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1A1A1A] text-white'
                        : 'text-[#525252] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Empty State if strict filters yield 0 matches */}
        {properties.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-[#FAF9F8] px-6 py-16 text-center">
            <p className="font-serif text-3xl text-[#1A1A1A]">
              No illustrative examples match that exact filter
            </p>
            <p className="text-sm text-[#6B6B6B] mt-2 max-w-md mx-auto">
              Reset your filters or message Calvin Anguria directly on WhatsApp for live off-market
              availability in Kampala.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white hover:border-[#1A1A1A] text-[#1A1A1A] px-6 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Show all examples</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Calvin, I am looking for a specific property in Kampala. Could you share current available listings?'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] hover:bg-black text-white px-6 py-2.5 text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* Clean Responsive Listings Grid (stacks 1-col at 390px, 2-col sm, 3-col lg) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {properties.map((property) => {
                const isSaved = savedIds.includes(property.id);
                const waUrl = buildWhatsAppUrl(
                  `Hello Calvin, I saw the illustrative listing "${property.title}" (${property.priceRangeLabel}) in ${property.locationLabel} on Prospects Estate Agency UG Ltd. Could you confirm current availability and arrange a viewing?`
                );

                return (
                  <article
                    key={property.id}
                    className="group flex flex-col justify-between min-w-0"
                  >
                    <div>
                      <div
                        onClick={() => onSelectProperty(property)}
                        className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F5F5F4] cursor-pointer"
                      >
                        <ResilientImage
                          src={property.image}
                          alt={`${property.title} in ${property.locationLabel}`}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(property.id);
                          }}
                          aria-label={isSaved ? 'Remove from saved' : 'Save listing'}
                          className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/92 hover:bg-white text-[#1A1A1A] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isSaved ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]'
                            }`}
                            strokeWidth={1.7}
                          />
                        </button>
                      </div>

                      {/* Clean Unboxed Editorial Metadata */}
                      <div className="pt-4">
                        <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#737373] tabular-nums">
                          <span className="font-medium text-[#404040]">
                            {property.priceRangeLabel}
                          </span>
                          <span>{property.locationLabel}</span>
                        </div>

                        <h3 className="font-serif text-[26px] sm:text-[28px] leading-[1.15] font-normal text-[#1A1A1A] mt-1">
                          <button
                            type="button"
                            onClick={() => onSelectProperty(property)}
                            className="text-left hover:text-[#417586] transition-colors cursor-pointer"
                          >
                            {property.title}
                          </button>
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-2 text-[12px] text-[#6B6B6B]">
                          <span>{property.specPrimary}</span>
                          <span aria-hidden="true">·</span>
                          <span>{property.specSecondary}</span>
                          <span aria-hidden="true">·</span>
                          <span>Illustrative example</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1A1A1A] hover:text-[#417586] transition-colors py-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Confirm on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectProperty(property)}
                        className="inline-flex items-center gap-1 text-[13px] text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors py-1 cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Minimalist Hairline Accent Rail */}
            <div className="mt-12 w-full h-[1.5px] bg-neutral-200 overflow-hidden">
              <div className="h-full w-1/3 bg-[#1A1A1A]" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
