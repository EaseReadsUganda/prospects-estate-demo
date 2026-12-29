import { useEffect } from 'react';
import { X, Heart, Check, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS,
  buildWhatsAppUrl,
  type PropertyListing,
} from '../data/realEstateData';
import { ResilientImage } from './ResilientImage';

function useEscapeToClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);
}

interface PropertyDetailModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export function PropertyDetailModal({
  property,
  onClose,
  isSaved,
  onToggleSave,
}: PropertyDetailModalProps) {
  useEscapeToClose(Boolean(property), onClose);

  if (!property) return null;

  const waHref = buildWhatsAppUrl(
    `Hello Calvin, I would like to confirm current availability and schedule a viewing for "${property.title}" (${property.priceRangeLabel}) in ${property.locationLabel}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${property.title} details`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-[#1A1A1A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-md border-b border-neutral-100">
          <div className="flex items-center gap-2 text-[13px] text-[#6B6B6B] min-w-0">
            <MapPin className="w-4 h-4 shrink-0 text-[#417586]" />
            <span className="truncate">{property.locationLabel}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full border border-neutral-200 hover:border-[#1A1A1A] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              <Heart
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#1A1A1A]' : ''}`}
                strokeWidth={1.7}
              />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close listing details"
              className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-7">
          {/* Property Photo */}
          <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#F5F5F4]">
            <ResilientImage
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8">
            {/* Details */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-[12.5px] text-[#6B6B6B]">
                  {property.locationLabel} · {property.category} · Illustrative example
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-3 mt-1.5">
                  <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-normal">
                    {property.title}
                  </h2>
                  <span className="font-serif text-[28px] sm:text-[34px] font-normal tabular-nums text-[#1A1A1A]">
                    {property.priceRangeLabel}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-neutral-100 text-[13px] text-[#525252]">
                  <span>{property.specPrimary}</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.specSecondary}</span>
                </div>
              </div>

              <p className="text-[14.5px] leading-[1.7] text-[#404040]">{property.summary}</p>

              <div>
                <h3 className="text-[13px] font-medium text-[#1A1A1A] mb-3">Key notes</h3>
                <ul className="space-y-2 text-[13.5px] text-[#525252]">
                  {property.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#417586] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Viewing Card — Calvin Anguria */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-neutral-200 p-5 bg-[#FAF9F8] space-y-4">
                <div>
                  <p className="text-[12px] text-[#737373]">Contact for viewing</p>
                  <p className="font-serif text-[26px] leading-tight text-[#1A1A1A] mt-0.5">
                    {BUSINESS.contactPerson}
                  </p>
                  <p className="text-[12.5px] text-[#6B6B6B] mt-0.5">
                    {BUSINESS.name} · {BUSINESS.location}
                  </p>
                </div>

                <p className="text-[13px] leading-[1.6] text-[#525252] pt-3 border-t border-neutral-200/80">
                  Listings shown are illustrative examples. Message Calvin on WhatsApp to confirm
                  current availability, exact pricing, and viewing times.
                </p>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1A1A] hover:bg-black text-white py-3 px-5 text-[13.5px] font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Confirm on WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white hover:border-[#1A1A1A] text-[#1A1A1A] py-3 px-5 text-[13.5px] font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
