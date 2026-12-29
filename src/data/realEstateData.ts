export type PropertyCategory =
  | 'All'
  | 'Condos'
  | 'Apartment Blocks'
  | 'Plots'
  | 'Homes';

export type AreaId =
  | 'Kyanja'
  | 'Naalya'
  | 'Ntinda'
  | 'Kira'
  | 'Najjera'
  | 'Kololo';

export interface KampalaArea {
  id: AreaId;
  name: string;
  fullLabel: string;
  focusLabel: string;
  description: string;
  mapFocus: string;
}

export interface PropertyListing {
  id: string;
  title: string;
  priceRangeLabel: string;
  minUgxMillions: number;
  area: AreaId;
  locationLabel: string;
  category: Exclude<PropertyCategory, 'All'>;
  specPrimary: string;
  specSecondary: string;
  roomBucket: '1-2' | '3-4' | 'multi-plot';
  image: string;
  mapCoords: {
    x: number; // percentage clamped safely inside viewport
    y: number;
  };
  summary: string;
  highlights: string[];
}

export interface SellRentOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  whatsappMessage: string;
}

export const BUSINESS = {
  name: 'Prospects Estate Agency UG Ltd',
  shortName: 'Prospects Estate Agency',
  location: 'Kyanja, Kampala, Uganda',
  contactPerson: 'Calvin Anguria',
  phoneDisplay: '+256 704 458 041',
  phoneHref: 'tel:+256704458041',
  whatsappBase: 'https://wa.me/256704458041',
  instagramHandle: '@prospectsestateagencyugld',
  instagramHref: 'https://instagram.com/prospectsestateagencyugld',
  facebookFollowers: '51K',
  footerCredit: 'Demo concept by Logicstac Studio',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return BUSINESS.whatsappBase;
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroBuilding: '/src/assets/images/hero_modern_building_1798546956632.jpg',
  aerialCityMap: '/src/assets/images/aerial_city_map_1798546956416.jpg',
  masterBedroom: '/src/assets/images/interior_master_bedroom_1798546958146.jpg',
  livingLounge: '/src/assets/images/interior_living_lounge_1798546957590.jpg',
  modernPenthouse: '/src/assets/images/interior_modern_penthouse_1798546958211.jpg',
  architecturalTownhouse: '/src/assets/images/exterior_architectural_townhouse_1798546958345.jpg',
} as const;

export const KAMPALA_AREAS: KampalaArea[] = [
  {
    id: 'Kyanja',
    name: 'Kyanja',
    fullLabel: 'Kyanja, Kampala',
    focusLabel: 'Apartment blocks & homes',
    description:
      'Our home base in northern Kampala, popular for income-generating apartment blocks, modern family homes, and residential plots.',
    mapFocus: 'object-center',
  },
  {
    id: 'Naalya',
    name: 'Naalya',
    fullLabel: 'Naalya, Kampala',
    focusLabel: 'Condos & residences',
    description:
      'Well-connected residential neighborhood known for contemporary condos, gated apartments, and quick Northern Bypass access.',
    mapFocus: 'object-[62%_45%]',
  },
  {
    id: 'Ntinda',
    name: 'Ntinda',
    fullLabel: 'Ntinda, Kampala',
    focusLabel: 'Homes & apartments',
    description:
      'Established Kampala hub offering convenient access to schools, shopping, residential homes, and rental units.',
    mapFocus: 'object-[38%_52%]',
  },
  {
    id: 'Kira',
    name: 'Kira',
    fullLabel: 'Kira, Kampala',
    focusLabel: 'Plots & family homes',
    description:
      'Growing suburban corridor prized for spacious residential plots and contemporary standalone homes.',
    mapFocus: 'object-[70%_38%]',
  },
  {
    id: 'Najjera',
    name: 'Najjera',
    fullLabel: 'Najjera, Kampala',
    focusLabel: 'Apartments & plots',
    description:
      'Fast-developing residential zone near Kyanja and Naalya with modern apartment blocks and residential developments.',
    mapFocus: 'object-[30%_44%]',
  },
  {
    id: 'Kololo',
    name: 'Kololo',
    fullLabel: 'Kololo, Kampala',
    focusLabel: 'Prime residences',
    description:
      'Central Kampala address sought after for executive residences, luxury condos, and private residential compounds.',
    mapFocus: 'object-[50%_32%]',
  },
];

export const WHY_US_FACTS = [
  {
    value: '51K',
    label: 'Facebook followers',
    targetSection: '#contact',
  },
  {
    value: 'Kyanja',
    label: 'Kampala, Uganda base',
    targetSection: '#areas',
  },
  {
    value: 'Direct',
    label: 'WhatsApp viewings',
    targetSection: '#contact',
  },
  {
    value: 'Kampala',
    label: 'Condos, blocks & plots',
    targetSection: '#listings',
  },
];

export const SELL_RENT_OPTIONS: SellRentOption[] = [
  {
    id: 'sell-property',
    title: 'Sell Your Property',
    subtitle: 'Homes, plots & blocks',
    description:
      'List your home, condo, apartment block, or Kampala plot with an agency backed by 51K Facebook followers.',
    image: IMAGES.heroBuilding,
    whatsappMessage:
      'Hello Calvin, I would like to discuss selling my property in Kampala with Prospects Estate Agency UG Ltd.',
  },
  {
    id: 'rent-out',
    title: 'Rent Out With Us',
    subtitle: 'Apartments & residences',
    description:
      'Connect your apartments, condos, or standalone residential homes across Kyanja, Naalya, and Kampala with prospective tenants.',
    image: IMAGES.livingLounge,
    whatsappMessage:
      'Hello Calvin, I would like to list a property for rent in Kampala with Prospects Estate Agency UG Ltd.',
  },
  {
    id: 'condos-blocks',
    title: 'Condos & Blocks',
    subtitle: 'Naalya & Kyanja focus',
    description:
      'Looking to acquire or market Naalya condos or multi-unit Kyanja apartment blocks? Speak directly with Calvin Anguria.',
    image: IMAGES.modernPenthouse,
    whatsappMessage:
      'Hello Calvin, I am interested in Naalya condos or Kyanja apartment blocks. Please share current availability.',
  },
  {
    id: 'plots-homes',
    title: 'Plots & Homes',
    subtitle: 'Across Kampala areas',
    description:
      'Explore residential plots and standalone homes across Kyanja, Kira, Najjera, Ntinda, and wider Kampala.',
    image: IMAGES.architecturalTownhouse,
    whatsappMessage:
      'Hello Calvin, I am looking for plots or homes in Kampala. Please share available options.',
  },
];

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'naalya-condo-2br',
    title: 'Naalya 2-Bedroom Condo',
    priceRangeLabel: 'From UGX 180M',
    minUgxMillions: 180,
    area: 'Naalya',
    locationLabel: 'Naalya, Kampala',
    category: 'Condos',
    specPrimary: '2 bedrooms',
    specSecondary: 'Gated condominium',
    roomBucket: '1-2',
    image: IMAGES.livingLounge,
    mapCoords: { x: 64, y: 28 },
    summary:
      'Illustrative Naalya condominium example featuring bright open living spaces, modern kitchen cabinetry, and convenient access to the Northern Bypass and Naalya amenities. Confirm current unit availability on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Sought-after Naalya residential neighborhood in Kampala',
      'Private viewing arranged directly via WhatsApp',
    ],
  },
  {
    id: 'kyanja-apartment-block',
    title: 'Kyanja Income Apartment Block',
    priceRangeLabel: 'From UGX 850M',
    minUgxMillions: 850,
    area: 'Kyanja',
    locationLabel: 'Kyanja, Kampala',
    category: 'Apartment Blocks',
    specPrimary: 'Multi-unit block',
    specSecondary: 'Rental income potential',
    roomBucket: 'multi-plot',
    image: IMAGES.heroBuilding,
    mapCoords: { x: 46, y: 24 },
    summary:
      'Illustrative Kyanja apartment block example suited for residential rental investors seeking multi-unit accommodation in a high-demand northern Kampala neighborhood. Confirm current blocks available on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Located in Kyanja, Kampala with strong residential demand',
      'On-site inspection scheduled directly on WhatsApp',
    ],
  },
  {
    id: 'kyanja-family-home',
    title: 'Kyanja Contemporary Family Home',
    priceRangeLabel: 'From UGX 450M',
    minUgxMillions: 450,
    area: 'Kyanja',
    locationLabel: 'Kyanja, Kampala',
    category: 'Homes',
    specPrimary: '4 bedrooms',
    specSecondary: 'Private compound',
    roomBucket: '3-4',
    image: IMAGES.architecturalTownhouse,
    mapCoords: { x: 30, y: 46 },
    summary:
      'Illustrative standalone Kyanja residence example offering generous bedrooms, natural daylight, and a walled residential compound close to schools and shopping. Confirm current homes available on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Standalone family residence in Kyanja, Kampala',
      'Direct viewing and title verification guidance',
    ],
  },
  {
    id: 'naalya-executive-condo',
    title: 'Naalya 3-Bedroom Modern Condo',
    priceRangeLabel: 'From UGX 280M',
    minUgxMillions: 280,
    area: 'Naalya',
    locationLabel: 'Naalya, Kampala',
    category: 'Condos',
    specPrimary: '3 bedrooms',
    specSecondary: 'Balcony & parking',
    roomBucket: '3-4',
    image: IMAGES.modernPenthouse,
    mapCoords: { x: 72, y: 48 },
    summary:
      'Illustrative 3-bedroom Naalya condo example designed with spacious living and dining areas, natural light, and dedicated resident parking. Confirm current availability and floor options on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Modern condo layout ideal for owner-occupiers or rental',
      'Quick access to Naalya, Ntinda, and Kira corridors',
    ],
  },
  {
    id: 'kira-residential-plot',
    title: 'Kira Residential Plot',
    priceRangeLabel: 'From UGX 120M',
    minUgxMillions: 120,
    area: 'Kira',
    locationLabel: 'Kira, Kampala',
    category: 'Plots',
    specPrimary: 'Residential plot',
    specSecondary: 'Developing neighborhood',
    roomBucket: 'multi-plot',
    image: IMAGES.aerialCityMap,
    mapCoords: { x: 66, y: 36 },
    summary:
      'Illustrative Kampala residential plot example in the Kira corridor suitable for building a private family residence or residential units. Confirm exact plot sizes and current availability on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Accessible residential neighborhood in Kira, Kampala',
      'Site visits coordinated directly with Calvin Anguria',
    ],
  },
  {
    id: 'kyanja-residential-plot',
    title: 'Kyanja Prime Development Plot',
    priceRangeLabel: 'From UGX 150M',
    minUgxMillions: 150,
    area: 'Kyanja',
    locationLabel: 'Kyanja, Kampala',
    category: 'Plots',
    specPrimary: 'Development plot',
    specSecondary: 'Accessible road frontage',
    roomBucket: 'multi-plot',
    image: IMAGES.aerialCityMap,
    mapCoords: { x: 56, y: 58 },
    summary:
      'Illustrative Kyanja plot example well-positioned for a custom home or apartment development in one of Kampala’s most active residential neighborhoods. Confirm current plots on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Located in Kyanja near established residential developments',
      'Book an in-person site visit via WhatsApp',
    ],
  },
  {
    id: 'ntinda-modern-home',
    title: 'Ntinda Residential Home',
    priceRangeLabel: 'From UGX 550M',
    minUgxMillions: 550,
    area: 'Ntinda',
    locationLabel: 'Ntinda, Kampala',
    category: 'Homes',
    specPrimary: '4 bedrooms',
    specSecondary: 'Central Kampala access',
    roomBucket: '3-4',
    image: IMAGES.masterBedroom,
    mapCoords: { x: 42, y: 42 },
    summary:
      'Illustrative Ntinda home example combining refined interior finishes with convenient proximity to Ntinda’s commercial centers, schools, and major roads. Confirm current listings on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Prime Ntinda residential setting in Kampala',
      'Arrange a private tour directly on WhatsApp',
    ],
  },
  {
    id: 'najjera-apartment-block',
    title: 'Najjera Multi-Unit Apartment Block',
    priceRangeLabel: 'From UGX 780M',
    minUgxMillions: 780,
    area: 'Najjera',
    locationLabel: 'Najjera, Kampala',
    category: 'Apartment Blocks',
    specPrimary: 'Multi-unit block',
    specSecondary: 'High-demand corridor',
    roomBucket: 'multi-plot',
    image: IMAGES.heroBuilding,
    mapCoords: { x: 35, y: 36 },
    summary:
      'Illustrative Najjera apartment block example positioned along Kampala’s busy Kyanja–Najjera–Naalya residential belt. Confirm current investment blocks and details on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Conveniently situated near Kyanja and Naalya',
      'Direct viewing arranged with Calvin Anguria',
    ],
  },
  {
    id: 'kololo-residence',
    title: 'Kololo Executive Residence',
    priceRangeLabel: 'From UGX 1.2B',
    minUgxMillions: 1200,
    area: 'Kololo',
    locationLabel: 'Kololo, Kampala',
    category: 'Homes',
    specPrimary: '4 bedrooms',
    specSecondary: 'Executive address',
    roomBucket: '3-4',
    image: IMAGES.modernPenthouse,
    mapCoords: { x: 52, y: 32 },
    summary:
      'Illustrative Kololo residential example offering spacious interiors, privacy, and central Kampala proximity. Confirm current executive residences and condos on WhatsApp.',
    highlights: [
      'Illustrative example — confirm current availability with Calvin Anguria',
      'Prestigious central Kampala neighborhood',
      'Confidential viewing booked via WhatsApp',
    ],
  },
];

export const PRICE_RANGES = [
  { id: 'all', label: 'Any UGX range', min: 0, max: Infinity },
  { id: 'from-100m', label: 'From UGX 100M', min: 100, max: 350 },
  { id: 'from-350m', label: 'From UGX 350M', min: 350, max: 750 },
  { id: 'from-750m', label: 'From UGX 750M+', min: 750, max: Infinity },
] as const;

export const ROOM_RANGES = [
  { id: 'all', label: 'Any size' },
  { id: '1-2', label: '1–2 bedrooms' },
  { id: '3-4', label: '3–4 bedrooms' },
  { id: 'multi-plot', label: 'Blocks & plots' },
] as const;
