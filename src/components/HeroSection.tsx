import { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  Banknote,
  LayoutGrid,
  Building2,
  ChevronDown,
  Menu,
  X,
  Check,
  Phone,
  MessageCircle,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  KAMPALA_AREAS,
  PRICE_RANGES,
  ROOM_RANGES,
  buildWhatsAppUrl,
  type AreaId,
  type PropertyCategory,
} from '../data/realEstateData';
import { ResilientImage } from './ResilientImage';

export interface SearchFilters {
  area: AreaId | 'All';
  priceRangeId: (typeof PRICE_RANGES)[number]['id'];
  roomRangeId: (typeof ROOM_RANGES)[number]['id'];
  category: PropertyCategory;
}

interface HeroSectionProps {
  activeArea: AreaId;
  onSelectArea: (area: AreaId) => void;
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  onNavCategory: (category: PropertyCategory) => void;
}

const PROPERTY_TYPE_OPTIONS: PropertyCategory[] = [
  'All',
  'Condos',
  'Apartment Blocks',
  'Plots',
  'Homes',
];

function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="#top"
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-sm ${
        dark
          ? 'text-[#1A1A1A] focus-visible:ring-[#1A1A1A]'
          : 'text-white focus-visible:ring-white'
      }`}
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
      <span className="text-[12px] sm:text-[13px] font-medium tracking-[0.07em] uppercase">
        <span className="sm:hidden">Prospects Estate</span>
        <span className="hidden sm:inline">{BUSINESS.shortName}</span>
      </span>
    </a>
  );
}

export function HeroSection({
  activeArea,
  onSelectArea,
  filters,
  onChangeFilters,
  onExecuteSearch,
  onNavCategory,
}: HeroSectionProps) {
  const [openField, setOpenField] = useState<
    null | 'location' | 'price' | 'rooms' | 'type' | 'headerArea'
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const searchBarRef = useRef<HTMLDivElement>(null);
  const headerAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu overlay is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(target) &&
        headerAreaRef.current &&
        !headerAreaRef.current.contains(target)
      ) {
        setOpenField(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenField(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const selectedAreaLabel =
    filters.area === 'All'
      ? 'All Kampala'
      : KAMPALA_AREAS.find((a) => a.id === filters.area)?.fullLabel ?? 'Kyanja, Kampala';

  const selectedPriceLabel =
    PRICE_RANGES.find((r) => r.id === filters.priceRangeId)?.label ?? 'Any UGX range';

  const selectedRoomsLabel =
    ROOM_RANGES.find((r) => r.id === filters.roomRangeId)?.label ?? 'Any size';

  const selectedTypeLabel =
    filters.category === 'All' ? 'All types' : filters.category;

  const handleNavLink = (href: string, category?: PropertyCategory) => {
    setMobileMenuOpen(false);
    if (category) {
      onNavCategory(category);
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] xl:min-h-[860px] flex flex-col justify-between overflow-x-clip bg-[#427687]"
    >
      {/* Full-bleed Architectural Background */}
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.heroBuilding}
          alt="Contemporary residential building architecture in Kampala"
          loading="eager"
          className="w-full h-full object-cover object-[72%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#234C5B]/60 via-[#2C5B6B]/22 to-[#1A1A1A]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2E5D6D]/55 via-transparent to-transparent"
        />
      </div>

      {/* Top Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-black/8 shadow-[0_1px_12px_rgba(0,0,0,0.04)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <BrandMark dark={scrolled} />

          {/* Zone 2: Single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            <button
              type="button"
              onClick={() => handleNavLink('#why-us')}
              className={`text-[13.5px] font-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:underline underline-offset-4 ${
                scrolled ? 'text-[#404040] hover:text-[#1A1A1A]' : 'text-white/90 hover:text-white'
              }`}
            >
              Why Us
            </button>
            <button
              type="button"
              onClick={() => handleNavLink('#listings', 'All')}
              className={`text-[13.5px] font-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:underline underline-offset-4 ${
                scrolled ? 'text-[#404040] hover:text-[#1A1A1A]' : 'text-white/90 hover:text-white'
              }`}
            >
              Listings
            </button>
            <button
              type="button"
              onClick={() => handleNavLink('#areas')}
              className={`text-[13.5px] font-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:underline underline-offset-4 ${
                scrolled ? 'text-[#404040] hover:text-[#1A1A1A]' : 'text-white/90 hover:text-white'
              }`}
            >
              Areas
            </button>
            <button
              type="button"
              onClick={() => handleNavLink('#sell-rent')}
              className={`text-[13.5px] font-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:underline underline-offset-4 ${
                scrolled ? 'text-[#404040] hover:text-[#1A1A1A]' : 'text-white/90 hover:text-white'
              }`}
            >
              Sell &amp; Rent
            </button>
            <button
              type="button"
              onClick={() => handleNavLink('#contact')}
              className={`text-[13.5px] font-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:underline underline-offset-4 ${
                scrolled ? 'text-[#404040] hover:text-[#1A1A1A]' : 'text-white/90 hover:text-white'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Area Switcher & WhatsApp CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0" ref={headerAreaRef}>
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenField((prev) => (prev === 'headerArea' ? null : 'headerArea'))
                }
                aria-expanded={openField === 'headerArea'}
                aria-haspopup="listbox"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  scrolled
                    ? 'border border-neutral-300 text-[#1A1A1A] hover:bg-neutral-100'
                    : 'border border-white/45 text-white hover:bg-white/12'
                }`}
              >
                <span>{activeArea}</span>
                <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
              </button>

              {openField === 'headerArea' && (
                <div
                  role="listbox"
                  aria-label="Select Kampala area"
                  className="absolute right-0 mt-2 w-56 rounded-2xl bg-white text-[#1A1A1A] shadow-xl border border-neutral-200/80 py-1.5 z-50"
                >
                  {KAMPALA_AREAS.map((area) => {
                    const isSelected = activeArea === area.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onSelectArea(area.id);
                          onChangeFilters({ ...filters, area: area.id });
                          setOpenField(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="font-medium text-[#1A1A1A]">{area.name}</div>
                          <div className="text-xs text-[#6B6B6B]">{area.focusLabel}</div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#1A1A1A]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href={buildWhatsAppUrl(
                'Hello Calvin, I would like to enquire about properties in Kampala with Prospects Estate Agency UG Ltd.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                scrolled
                  ? 'bg-[#1A1A1A] text-white hover:bg-black'
                  : 'bg-white text-[#1A1A1A] hover:bg-neutral-100'
              }`}
            >
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Action + Menu Button */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppUrl(
                'Hello Calvin, I would like to enquire about available properties in Kampala.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                scrolled
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-white text-[#1A1A1A]'
              }`}
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#1A1A1A] hover:bg-neutral-100'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 md:hidden bg-white text-[#1A1A1A] flex flex-col justify-between overflow-y-auto"
        >
          <div>
            <div className="px-4 h-16 flex items-center justify-between border-b border-neutral-200/80">
              <BrandMark dark />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full text-[#1A1A1A] hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="px-5 py-6 flex flex-col">
              {[
                { label: 'Why Us', href: '#why-us' },
                { label: 'Featured Listings', href: '#listings', category: 'All' as PropertyCategory },
                { label: 'Naalya Condos', href: '#listings', category: 'Condos' as PropertyCategory },
                {
                  label: 'Kyanja Apartment Blocks',
                  href: '#listings',
                  category: 'Apartment Blocks' as PropertyCategory,
                },
                { label: 'Plots & Homes', href: '#listings', category: 'Plots' as PropertyCategory },
                { label: 'Areas in Kampala', href: '#areas' },
                { label: 'Sell & Rent With Us', href: '#sell-rent' },
                { label: 'Contact Calvin Anguria', href: '#contact' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavLink(item.href, item.category)}
                  className="text-left py-3.5 text-[17px] font-normal text-[#1A1A1A] border-b border-neutral-100 last:border-0 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="px-5 pb-6">
              <p className="text-xs text-[#6B6B6B] mb-2.5">Kampala areas</p>
              <div className="grid grid-cols-3 gap-2">
                {KAMPALA_AREAS.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => {
                      onSelectArea(area.id);
                      onChangeFilters({ ...filters, area: area.id });
                      handleNavLink('#areas');
                    }}
                    className={`min-h-[44px] px-2.5 rounded-xl text-xs font-medium text-center transition-colors cursor-pointer ${
                      activeArea === area.id
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-[#F5F5F4] text-[#1A1A1A]'
                    }`}
                  >
                    {area.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-5 py-5 border-t border-neutral-200/80 bg-[#FAF9F8] space-y-2.5">
            <a
              href={buildWhatsAppUrl(
                'Hello Calvin, I would like to book a viewing with Prospects Estate Agency UG Ltd.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1A1A] text-white text-sm font-medium px-5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp {BUSINESS.contactPerson}</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white text-[#1A1A1A] text-sm font-medium px-5"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}

      {/* Main Hero Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-40 pb-8 sm:pb-12 flex-1 flex flex-col justify-between gap-10 sm:gap-12">
        {/* Editorial Serif Headline — zero truncation/overflow at 390px */}
        <div className="max-w-2xl min-w-0">
          <h1 className="font-serif text-white text-[42px] sm:text-[66px] lg:text-[82px] xl:text-[90px] leading-[1.03] sm:leading-[0.98] tracking-[-0.02em] font-normal text-balance break-words drop-shadow-[0_2px_18px_rgba(0,0,0,0.12)]">
            Find the <em className="italic font-normal">right home</em>
            <br />
            in Kampala
          </h1>
          <p className="mt-4 text-[14px] sm:text-[15.5px] leading-[1.6] text-white/90 max-w-md">
            Prospects Estate Agency UG Ltd · Kyanja, Kampala. Naalya condos, Kyanja apartment
            blocks, plots, and homes across Kampala.
          </p>
        </div>

        {/* Floating Smoked-Glass Property Search Bar */}
        <div ref={searchBarRef} className="w-full">
          <div className="relative rounded-[26px] lg:rounded-full bg-[#3A3733]/68 backdrop-blur-xl border border-white/15 p-3 sm:p-3.5 lg:p-2.5 lg:pl-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.15fr_1fr_1fr_auto] items-center gap-2 sm:gap-3 lg:gap-2">
              {/* Field 1: Location */}
              <div className="relative min-w-0">
                <button
                  type="button"
                  onClick={() =>
                    setOpenField((prev) => (prev === 'location' ? null : 'location'))
                  }
                  className="w-full min-h-[48px] flex items-center gap-3 rounded-2xl lg:rounded-full px-2 py-1.5 text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shrink-0">
                    <MapPin className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] text-white/75 leading-tight">
                      Area in Kampala
                    </span>
                    <span className="flex items-center gap-1 text-[14px] sm:text-[14.5px] font-medium text-white truncate mt-0.5">
                      <span className="truncate">{selectedAreaLabel}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
                    </span>
                  </span>
                </button>

                {openField === 'location' && (
                  <div className="absolute left-0 bottom-full mb-3 w-full sm:w-64 rounded-2xl bg-white text-[#1A1A1A] shadow-2xl border border-neutral-200/80 py-1.5 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        onChangeFilters({ ...filters, area: 'All' });
                        setOpenField(null);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-neutral-50 cursor-pointer"
                    >
                      <span className="font-medium">All Kampala areas</span>
                      {filters.area === 'All' && <Check className="w-4 h-4" />}
                    </button>
                    {KAMPALA_AREAS.map((area) => (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => {
                          onSelectArea(area.id);
                          onChangeFilters({ ...filters, area: area.id });
                          setOpenField(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-neutral-50 cursor-pointer"
                      >
                        <div>
                          <div className="font-medium">{area.fullLabel}</div>
                          <div className="text-xs text-[#6B6B6B]">{area.focusLabel}</div>
                        </div>
                        {filters.area === area.id && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Field 2: Budget Range */}
              <div className="relative min-w-0">
                <button
                  type="button"
                  onClick={() => setOpenField((prev) => (prev === 'price' ? null : 'price'))}
                  className="w-full min-h-[48px] flex items-center gap-3 rounded-2xl lg:rounded-full px-2 py-1.5 text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shrink-0">
                    <Banknote className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] text-white/75 leading-tight">
                      Guide range
                    </span>
                    <span className="flex items-center gap-1 text-[14px] sm:text-[14.5px] font-medium text-white tabular-nums truncate mt-0.5">
                      <span className="truncate">{selectedPriceLabel}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
                    </span>
                  </span>
                </button>

                {openField === 'price' && (
                  <div className="absolute left-0 bottom-full mb-3 w-full sm:w-60 rounded-2xl bg-white text-[#1A1A1A] shadow-2xl border border-neutral-200/80 py-1.5 z-50">
                    {PRICE_RANGES.map((range) => (
                      <button
                        key={range.id}
                        type="button"
                        onClick={() => {
                          onChangeFilters({ ...filters, priceRangeId: range.id });
                          setOpenField(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-neutral-50 cursor-pointer tabular-nums"
                      >
                        <span className="font-medium">{range.label}</span>
                        {filters.priceRangeId === range.id && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Field 3: Size / Units */}
              <div className="relative min-w-0">
                <button
                  type="button"
                  onClick={() => setOpenField((prev) => (prev === 'rooms' ? null : 'rooms'))}
                  className="w-full min-h-[48px] flex items-center gap-3 rounded-2xl lg:rounded-full px-2 py-1.5 text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shrink-0">
                    <LayoutGrid className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] text-white/75 leading-tight">
                      Layout / size
                    </span>
                    <span className="flex items-center gap-1 text-[14px] sm:text-[14.5px] font-medium text-white truncate mt-0.5">
                      <span className="truncate">{selectedRoomsLabel}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
                    </span>
                  </span>
                </button>

                {openField === 'rooms' && (
                  <div className="absolute left-0 bottom-full mb-3 w-full sm:w-52 rounded-2xl bg-white text-[#1A1A1A] shadow-2xl border border-neutral-200/80 py-1.5 z-50">
                    {ROOM_RANGES.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => {
                          onChangeFilters({ ...filters, roomRangeId: room.id });
                          setOpenField(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-neutral-50 cursor-pointer"
                      >
                        <span className="font-medium">{room.label}</span>
                        {filters.roomRangeId === room.id && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Field 4: Property type */}
              <div className="relative min-w-0">
                <button
                  type="button"
                  onClick={() => setOpenField((prev) => (prev === 'type' ? null : 'type'))}
                  className="w-full min-h-[48px] flex items-center gap-3 rounded-2xl lg:rounded-full px-2 py-1.5 text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shrink-0">
                    <Building2 className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] text-white/75 leading-tight">
                      Property type
                    </span>
                    <span className="flex items-center gap-1 text-[14px] sm:text-[14.5px] font-medium text-white truncate mt-0.5">
                      <span className="truncate">{selectedTypeLabel}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
                    </span>
                  </span>
                </button>

                {openField === 'type' && (
                  <div className="absolute left-0 lg:right-0 lg:left-auto bottom-full mb-3 w-full sm:w-56 rounded-2xl bg-white text-[#1A1A1A] shadow-2xl border border-neutral-200/80 py-1.5 z-50">
                    {PROPERTY_TYPE_OPTIONS.map((typeOption) => (
                      <button
                        key={typeOption}
                        type="button"
                        onClick={() => {
                          onChangeFilters({ ...filters, category: typeOption });
                          setOpenField(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-neutral-50 cursor-pointer"
                      >
                        <span className="font-medium">
                          {typeOption === 'All' ? 'All types' : typeOption}
                        </span>
                        {filters.category === typeOption && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search CTA Button */}
              <div className="sm:col-span-2 lg:col-span-1 pt-1 lg:pt-0">
                <button
                  type="button"
                  onClick={() => {
                    setOpenField(null);
                    onExecuteSearch();
                  }}
                  className="w-full lg:w-auto min-h-[48px] px-9 py-3.5 rounded-full bg-[#1C1C1C] hover:bg-black text-white text-[14px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
