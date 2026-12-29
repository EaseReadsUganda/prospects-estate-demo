import { ArrowUpRight } from 'lucide-react';
import { SELL_RENT_OPTIONS, buildWhatsAppUrl } from '../data/realEstateData';
import { ResilientImage } from './ResilientImage';

export function ServicesSection() {
  return (
    <section id="sell-rent" className="bg-white pb-20 sm:pb-28 lg:pb-32 pt-4">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <h2 className="font-serif text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.02] tracking-[-0.02em] font-normal text-[#1A1A1A]">
            Sell &amp; <em className="italic font-normal">rent</em> with us
          </h2>
          <p className="text-[14px] text-[#6B6B6B] max-w-sm sm:text-right">
            List your Kampala property or enquire about current availability directly with Calvin
            Anguria on WhatsApp.
          </p>
        </div>

        {/* 4-Column Architectural Cards — every CTA wired to WhatsApp, zero agency fee pricing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SELL_RENT_OPTIONS.map((item) => {
            const waHref = buildWhatsAppUrl(item.whatsappMessage);
            return (
              <article key={item.id} className="group flex flex-col">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F5F5F4] mb-4"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </a>

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-serif text-[26px] leading-[1.15] font-normal text-[#1A1A1A] group-hover:text-[#417586] transition-colors">
                      <a href={waHref} target="_blank" rel="noopener noreferrer">
                        {item.title}
                      </a>
                    </h3>
                    <p className="text-[12.5px] text-[#737373] mt-1">{item.subtitle}</p>
                  </div>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${item.title} on WhatsApp`}
                    className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-[#1A1A1A] shrink-0 transition-colors group-hover:bg-[#1A1A1A] group-hover:text-white group-hover:border-[#1A1A1A]"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
                  </a>
                </div>

                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#525252]">
                  {item.description}
                </p>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1A1A1A] hover:text-[#417586] transition-colors self-start py-1"
                >
                  <span>Enquire on WhatsApp</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
