import { ArrowRight, Globe, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ETHIOPIA_REGIONS, SUPPORTED_LANGUAGES } from '../data/demoServices';
import { TRANSLATIONS } from '../i18n/translations';
import { LanguageCode, ServiceCategory, ServiceRecord } from '../types/domain';
import { DemoNoticeBar } from './DemoNoticeBar';
import { VerificationIndicator } from './VerificationIndicator';

interface SupportFinderProps {
  services: ServiceRecord[];
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  selectedCategory: ServiceCategory | 'ALL';
  onCategoryChange: (cat: ServiceCategory | 'ALL') => void;
  onSelectService: (serviceId: string, triggerDeadEnd?: boolean) => void;
}

export function SupportFinder({
  services,
  language,
  onLanguageChange,
  selectedCategory,
  onCategoryChange,
  onSelectService,
}: SupportFinderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [selectedTown, setSelectedTown] = useState<string>('ALL');
  const [selectedLangFilter, setSelectedLangFilter] = useState<string>('ALL');
  const [onlyFree, setOnlyFree] = useState(false);
  const [onlyWheelchair, setOnlyWheelchair] = useState(false);
  const [onlyRemote, setOnlyRemote] = useState(false);

  const t = TRANSLATIONS[language];

  const availableRegions = useMemo(() => {
    const set = new Set<string>(Object.keys(ETHIOPIA_REGIONS));
    services.forEach((s) => set.add(s.region));
    return Array.from(set).sort();
  }, [services]);

  const availableTowns = useMemo(() => {
    const set = new Set<string>();
    if (selectedRegion !== 'ALL' && ETHIOPIA_REGIONS[selectedRegion]) {
      ETHIOPIA_REGIONS[selectedRegion].forEach((town) => set.add(town));
    }
    services.forEach((s) => {
      if (selectedRegion === 'ALL' || s.region === selectedRegion) {
        set.add(s.town);
      }
    });
    return Array.from(set).sort();
  }, [services, selectedRegion]);

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedTown('ALL');
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    onCategoryChange('ALL');
    setSelectedRegion('ALL');
    setSelectedTown('ALL');
    setSelectedLangFilter('ALL');
    setOnlyFree(false);
    setOnlyWheelchair(false);
    setOnlyRemote(false);
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((service) => {
      if (selectedCategory !== 'ALL' && service.category !== selectedCategory) return false;
      if (selectedRegion !== 'ALL' && service.region !== selectedRegion) return false;
      if (selectedTown !== 'ALL' && service.town !== selectedTown) return false;
      if (
        selectedLangFilter !== 'ALL' &&
        !service.languages.includes(selectedLangFilter)
      ) {
        return false;
      }
      if (onlyFree && !service.accessibility.freeOfCharge) return false;
      if (onlyWheelchair && !service.accessibility.wheelchairAccessible) return false;
      if (onlyRemote && !service.accessibility.remoteOrPhoneAvailable) return false;

      if (q.length > 0) {
        const haystack = [
          service.name,
          service.nameAm,
          service.summary,
          service.summaryAm,
          service.region,
          service.town,
          service.languages.join(' '),
          service.accessibility.notes,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    services,
    searchQuery,
    selectedCategory,
    selectedRegion,
    selectedTown,
    selectedLangFilter,
    onlyFree,
    onlyWheelchair,
    onlyRemote,
  ]);

  const categoryTabs: Array<{ id: ServiceCategory | 'ALL'; label: string }> = [
    { id: 'ALL', label: t.finder.allCategories },
    { id: ServiceCategory.Healthcare, label: t.categories[ServiceCategory.Healthcare] },
    { id: ServiceCategory.LegalSupport, label: t.categories[ServiceCategory.LegalSupport] },
    { id: ServiceCategory.Counseling, label: t.categories[ServiceCategory.Counseling] },
    {
      id: ServiceCategory.SafeAccommodation,
      label: t.categories[ServiceCategory.SafeAccommodation],
    },
    { id: ServiceCategory.GeneralSupport, label: t.categories[ServiceCategory.GeneralSupport] },
  ];

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'ALL' ||
    selectedRegion !== 'ALL' ||
    selectedTown !== 'ALL' ||
    selectedLangFilter !== 'ALL' ||
    onlyFree ||
    onlyWheelchair ||
    onlyRemote;

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header & Language Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {t.finder.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
              {t.finder.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? 'bg-violet-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                language === 'am'
                  ? 'bg-violet-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              አማርኛ
            </button>
          </div>
        </div>

        <DemoNoticeBar language={language} compact />

        {/* Filter Workspace */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
          {/* Category Segmented Controls */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onCategoryChange(tab.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-violet-950 font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search & Location Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="sm:col-span-2 lg:col-span-1 relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.finder.searchPlaceholder}
                aria-label={t.finder.searchPlaceholder}
                className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
              />
            </div>

            <select
              value={selectedRegion}
              onChange={(e) => handleRegionChange(e.target.value)}
              aria-label={t.finder.allRegions}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
            >
              <option value="ALL">{t.finder.allRegions}</option>
              {availableRegions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>

            <select
              value={selectedTown}
              onChange={(e) => setSelectedTown(e.target.value)}
              aria-label={t.finder.allTowns}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
            >
              <option value="ALL">{t.finder.allTowns}</option>
              {availableTowns.map((town) => (
                <option key={town} value={town}>
                  {town}
                </option>
              ))}
            </select>

            <select
              value={selectedLangFilter}
              onChange={(e) => setSelectedLangFilter(e.target.value)}
              aria-label={t.finder.allLanguages}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
            >
              <option value="ALL">{t.finder.allLanguages}</option>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Accessibility Interactive Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <button
                type="button"
                aria-pressed={onlyFree}
                onClick={() => setOnlyFree((v) => !v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  onlyFree
                    ? 'bg-violet-900 text-white border-violet-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-violet-400'
                }`}
              >
                {t.finder.filterFree}
              </button>
              <button
                type="button"
                aria-pressed={onlyWheelchair}
                onClick={() => setOnlyWheelchair((v) => !v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  onlyWheelchair
                    ? 'bg-violet-900 text-white border-violet-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-violet-400'
                }`}
              >
                {t.finder.filterWheelchair}
              </button>
              <button
                type="button"
                aria-pressed={onlyRemote}
                onClick={() => setOnlyRemote((v) => !v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  onlyRemote
                    ? 'bg-violet-900 text-white border-violet-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-violet-400'
                }`}
              >
                {t.finder.filterRemote}
              </button>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-900 hover:text-violet-700 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {t.finder.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">
            <span className="font-mono-tabular font-semibold text-slate-900 mr-1.5">
              {filteredServices.length}
            </span>
            {t.finder.resultsCount}
          </p>
        </div>

        {/* Service Results */}
        {filteredServices.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-xl mx-auto">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-2">
              {t.finder.emptyTitle}
            </h2>
            <p className="text-sm text-slate-600 mb-5">{t.finder.emptyBody}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-4 py-2 text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors"
            >
              {t.finder.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredServices.map((service) => {
              const displayName = language === 'am' ? service.nameAm : service.name;
              const displaySummary = language === 'am' ? service.summaryAm : service.summary;
              const displayAccess =
                language === 'am'
                  ? service.accessibility.notesAm
                  : service.accessibility.notes;

              return (
                <article
                  key={service.id}
                  className="bg-white border border-slate-200 hover:border-violet-300 rounded-xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    {/* Quiet 1-line unboxed metadata kicker */}
                    <p className="text-xs font-medium text-slate-500 mb-2">
                      <span className="text-violet-900 font-semibold">
                        {t.categories[service.category]}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>
                        {service.town}, {service.region}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>DEMO DATA</span>
                    </p>

                    <h2 className="font-display text-lg font-semibold text-slate-950 mb-2 leading-snug">
                      {displayName}
                    </h2>

                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      {displaySummary}
                    </p>

                    <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3 mb-4">
                      <p>
                        <span className="font-semibold text-slate-800">
                          {t.details.languagesSupported}:
                        </span>{' '}
                        {service.languages.join(', ')}
                      </p>
                      <p className="line-clamp-2">
                        <span className="font-semibold text-slate-800">
                          {t.details.accessibilityTitle}:
                        </span>{' '}
                        {displayAccess}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <VerificationIndicator
                      status={service.verificationStatus}
                      lastVerifiedDate={service.lastVerifiedDate}
                      language={language}
                    />

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id, true)}
                        className="text-xs font-medium text-slate-600 hover:text-violet-900 underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        {t.finder.cannotAccessShort}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id, false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.finder.viewDetails}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
