import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone, MapPin } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/realEstateData';

const INQUIRY_TOPICS = [
  'Book a property viewing',
  'Naalya condos availability',
  'Kyanja apartment blocks',
  'Plots & homes in Kampala',
  'Sell or rent my property',
] as const;

export function BlogSection() {
  const [selectedTopic, setSelectedTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    INQUIRY_TOPICS[0]
  );
  const [note, setNote] = useState('');

  const composedMessage = note.trim()
    ? `Hello Calvin, I am reaching out to Prospects Estate Agency UG Ltd regarding: ${selectedTopic}. ${note.trim()}`
    : `Hello Calvin, I am reaching out to Prospects Estate Agency UG Ltd regarding: ${selectedTopic}. Could we confirm availability and arrange a viewing?`;

  const whatsappHref = buildWhatsAppUrl(composedMessage);

  return (
    <section id="contact" className="bg-white pt-6 pb-24 sm:pb-28 lg:pb-36">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14 sm:mb-16">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.02] tracking-[-0.02em] font-normal text-[#1A1A1A]">
              Book a <em className="italic font-normal">viewing</em>
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#525252] max-w-md">
              Speak directly with <span className="text-[#1A1A1A] font-medium">{BUSINESS.contactPerson}</span>{' '}
              at {BUSINESS.name} in {BUSINESS.location} to confirm live listings or arrange an
              in-person viewing.
            </p>
          </div>

          {/* Direct WhatsApp Viewing Composer */}
          <div className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-[#FAF9F8] p-5 sm:p-7">
            <p className="text-[12.5px] text-[#6B6B6B] mb-3">Select what you are looking for</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {INQUIRY_TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-white border border-neutral-200 text-[#404040] hover:border-[#1A1A1A]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <label className="block text-[12.5px] text-[#6B6B6B] mb-1.5" htmlFor="wa-note">
              Preferred Kampala area, budget range, or viewing day (optional)
            </label>
            <textarea
              id="wa-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Looking for a 2-bedroom condo in Naalya or a plot in Kyanja this week..."
              className="w-full rounded-xl bg-white border border-neutral-300 px-3.5 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#8C8C8C] focus:outline-none focus:border-[#1A1A1A]"
            />

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1A1A] hover:bg-black text-white px-6 py-3 text-[13.5px] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp {BUSINESS.contactPerson}</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white hover:border-[#1A1A1A] text-[#1A1A1A] px-6 py-3 text-[13.5px] font-medium transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Minimalist Editorial Contact Strip (preserves exact lower-section visual cadence) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <a
            href={buildWhatsAppUrl(
              'Hello Calvin, I would like to book a property viewing in Kampala.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between min-h-[145px] pt-6 sm:pt-0 border-t border-neutral-200 sm:border-t-0 first:border-t-0 first:pt-0"
          >
            <div>
              <h3 className="font-serif text-[25px] lg:text-[27px] leading-[1.2] font-normal text-[#1A1A1A] group-hover:text-[#417586] transition-colors">
                WhatsApp Viewing with {BUSINESS.contactPerson}
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#6B6B6B] tabular-nums">
                {BUSINESS.phoneDisplay}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-[12.5px] text-[#737373]">
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 text-[#1A1A1A] opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>

          <a
            href={BUSINESS.phoneHref}
            className="group flex flex-col justify-between min-h-[145px] pt-6 sm:pt-0 border-t border-neutral-200 sm:border-t-0"
          >
            <div>
              <h3 className="font-serif text-[25px] lg:text-[27px] leading-[1.2] font-normal text-[#1A1A1A] group-hover:text-[#417586] transition-colors">
                Call Directly for Live Availability
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#6B6B6B] tabular-nums">
                {BUSINESS.phoneDisplay}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-[12.5px] text-[#737373]">
              <span>Direct telephone</span>
              <ArrowUpRight className="w-4 h-4 text-[#1A1A1A] opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>

          <a
            href={BUSINESS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between min-h-[145px] pt-6 sm:pt-0 border-t border-neutral-200 sm:border-t-0"
          >
            <div>
              <h3 className="font-serif text-[25px] lg:text-[27px] leading-[1.2] font-normal text-[#1A1A1A] group-hover:text-[#417586] transition-colors">
                Follow Recent Listings on Instagram
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#6B6B6B] break-all">
                {BUSINESS.instagramHandle}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-[12.5px] text-[#737373]">
              <span>Open Instagram</span>
              <ArrowUpRight className="w-4 h-4 text-[#1A1A1A] opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>

          <div className="flex flex-col justify-between min-h-[145px] pt-6 sm:pt-0 border-t border-neutral-200 sm:border-t-0">
            <div>
              <h3 className="font-serif text-[25px] lg:text-[27px] leading-[1.2] font-normal text-[#1A1A1A]">
                Based in Kyanja, Kampala
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#6B6B6B]">
                {BUSINESS.location} · {BUSINESS.facebookFollowers} Facebook followers
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-[12.5px] text-[#737373]">
              <span>Kampala, Uganda</span>
              <MapPin className="w-4 h-4 text-[#1A1A1A] opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
