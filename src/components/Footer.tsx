import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS,
  KAMPALA_AREAS,
  buildWhatsAppUrl,
  type AreaId,
  type PropertyCategory,
} from '../data/realEstateData';

interface FooterProps {
  onSelectArea: (area: AreaId) => void;
  onNavCategory: (category: PropertyCategory) => void;
}

export function Footer({ onSelectArea, onNavCategory }: FooterProps) {
  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#FAF9F8] border-t border-neutral-200/80 text-[#1A1A1A]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Direct WhatsApp CTA */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[#1A1A1A] whitespace-nowrap"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M13.6 6.4L11.2 11.2L6.4 13.6L8.8 8.8L13.6 6.4Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[12.5px] font-medium tracking-[0.07em] uppercase">
                {BUSINESS.name}
              </span>
            </a>

            <p className="text-[14px] leading-[1.65] text-[#5C5C5C] max-w-xs">
              Based in {BUSINESS.location}. Naalya condos, Kyanja apartment blocks, plots, and
              homes across Kampala. {BUSINESS.facebookFollowers} Facebook followers.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello Calvin, I would like to arrange a viewing with Prospects Estate Agency UG Ltd.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] hover:bg-black text-white px-5 py-2.5 text-[13px] font-medium transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp viewing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white hover:border-[#1A1A1A] text-[#1A1A1A] px-4 py-2.5 text-[13px] font-medium transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-medium text-[#1A1A1A] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#5C5C5C]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavCategory('All');
                    scrollTo('#listings');
                  }}
                  className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  Featured listings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavCategory('Condos');
                    scrollTo('#listings');
                  }}
                  className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  Naalya condos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavCategory('Apartment Blocks');
                    scrollTo('#listings');
                  }}
                  className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  Kyanja apartment blocks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavCategory('Plots');
                    scrollTo('#listings');
                  }}
                  className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  Kampala plots
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#why-us')}
                  className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  Why us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#sell-rent')}
                  className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  Sell &amp; rent with us
                </button>
              </li>
            </ul>
          </div>

          {/* Kampala Areas */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-medium text-[#1A1A1A] mb-4">Kampala Areas</h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#5C5C5C]">
              {KAMPALA_AREAS.map((area) => (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArea(area.id);
                      scrollTo('#areas');
                    }}
                    className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
                  >
                    {area.fullLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-[13px] font-medium text-[#1A1A1A]">Contact</h3>
            <div className="text-[13.5px] text-[#5C5C5C] space-y-2">
              <p className="text-[#1A1A1A] font-medium">{BUSINESS.contactPerson}</p>
              <p>{BUSINESS.location}</p>
              <p>
                WhatsApp:{' '}
                <a
                  href={BUSINESS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#417586] tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                Phone:{' '}
                <a
                  href={BUSINESS.phoneHref}
                  className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#417586] tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                Instagram:{' '}
                <a
                  href={BUSINESS.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#417586] break-all"
                >
                  {BUSINESS.instagramHandle}
                </a>
              </p>
              <p>Facebook: {BUSINESS.facebookFollowers} followers</p>
            </div>
          </div>
        </div>

        {/* Exact Required Footer Line */}
        <div className="mt-14 pt-6 border-t border-neutral-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#737373]">
          <p>{BUSINESS.footerCredit}</p>
          <p>{BUSINESS.name} · {BUSINESS.location}</p>
        </div>
      </div>
    </footer>
  );
}
