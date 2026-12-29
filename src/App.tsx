import { useState, useMemo, useEffect } from 'react';
import {
  KAMPALA_AREAS,
  PRICE_RANGES,
  PROPERTIES,
  ROOM_RANGES,
  type AreaId,
  type PropertyCategory,
  type PropertyListing,
} from './data/realEstateData';
import { HeroSection, type SearchFilters } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { CityMapSection } from './components/CityMapSection';
import { BestPropertiesSection } from './components/BestPropertiesSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { PropertyDetailModal } from './components/Modals';

const DEFAULT_HERO_FILTERS: SearchFilters = {
  area: 'Kyanja',
  priceRangeId: 'all',
  roomRangeId: 'all',
  category: 'All',
};

const ALL_UNFILTERED: SearchFilters = {
  area: 'All',
  priceRangeId: 'all',
  roomRangeId: 'all',
  category: 'All',
};

const STORAGE_SAVED_KEY = 'prospects_ug_saved_listings';

export default function App() {
  const [activeArea, setActiveArea] = useState<AreaId>('Kyanja');
  const [heroFilters, setHeroFilters] = useState<SearchFilters>(DEFAULT_HERO_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState<SearchFilters>(ALL_UNFILTERED);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectArea = (area: AreaId) => {
    setActiveArea(area);
    setHeroFilters((prev) => ({ ...prev, area }));
  };

  const handleExecuteHeroSearch = () => {
    setAppliedFilters({ ...heroFilters });
    if (heroFilters.area !== 'All') {
      setActiveArea(heroFilters.area);
    }
    const target = document.querySelector('#listings');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavCategory = (category: PropertyCategory) => {
    setAppliedFilters({
      area: 'All',
      priceRangeId: 'all',
      roomRangeId: 'all',
      category,
    });
    setHeroFilters((prev) => ({ ...prev, category }));
  };

  const handleSelectCategoryTab = (category: PropertyCategory) => {
    setAppliedFilters((prev) => ({ ...prev, category }));
  };

  const handleResetFilters = () => {
    setAppliedFilters(ALL_UNFILTERED);
  };

  const filteredProperties = useMemo(() => {
    const priceSpec =
      PRICE_RANGES.find((r) => r.id === appliedFilters.priceRangeId) ?? PRICE_RANGES[0];

    return PROPERTIES.filter((prop) => {
      if (appliedFilters.area !== 'All' && prop.area !== appliedFilters.area) {
        return false;
      }
      if (appliedFilters.category !== 'All' && prop.category !== appliedFilters.category) {
        return false;
      }
      if (priceSpec.id !== 'all') {
        if (prop.minUgxMillions < priceSpec.min || prop.minUgxMillions > priceSpec.max) {
          return false;
        }
      }
      if (appliedFilters.roomRangeId !== 'all') {
        if (prop.roomBucket !== appliedFilters.roomRangeId) {
          return false;
        }
      }
      return true;
    });
  }, [appliedFilters]);

  const hasActiveFilters =
    appliedFilters.area !== 'All' ||
    appliedFilters.priceRangeId !== 'all' ||
    appliedFilters.roomRangeId !== 'all' ||
    appliedFilters.category !== 'All';

  const filterSummary = useMemo(() => {
    const parts: string[] = [];
    if (appliedFilters.area !== 'All') {
      const label = KAMPALA_AREAS.find((a) => a.id === appliedFilters.area)?.fullLabel;
      if (label) parts.push(label);
    }
    if (appliedFilters.category !== 'All') {
      parts.push(appliedFilters.category);
    }
    if (appliedFilters.priceRangeId !== 'all') {
      const priceLabel = PRICE_RANGES.find((r) => r.id === appliedFilters.priceRangeId)?.label;
      if (priceLabel) parts.push(priceLabel);
    }
    if (appliedFilters.roomRangeId !== 'all') {
      const roomLabel = ROOM_RANGES.find((r) => r.id === appliedFilters.roomRangeId)?.label;
      if (roomLabel) parts.push(roomLabel);
    }
    return parts.join(' · ');
  }, [appliedFilters]);

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] overflow-x-hidden">
      <HeroSection
        activeArea={activeArea}
        onSelectArea={handleSelectArea}
        filters={heroFilters}
        onChangeFilters={setHeroFilters}
        onExecuteSearch={handleExecuteHeroSearch}
        onNavCategory={handleNavCategory}
      />

      <main>
        <BestPropertiesSection
          properties={filteredProperties}
          activeCategory={appliedFilters.category}
          onSelectCategory={handleSelectCategoryTab}
          hasActiveFilters={hasActiveFilters}
          filterSummary={filterSummary}
          onResetFilters={handleResetFilters}
          onSelectProperty={setSelectedProperty}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
        />

        <CityMapSection
          activeArea={activeArea}
          onSelectArea={handleSelectArea}
          onSelectProperty={setSelectedProperty}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
        />

        <AboutSection />

        <ServicesSection />

        <BlogSection />
      </main>

      <Footer onSelectArea={handleSelectArea} onNavCategory={handleNavCategory} />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        isSaved={selectedProperty ? savedIds.includes(selectedProperty.id) : false}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
