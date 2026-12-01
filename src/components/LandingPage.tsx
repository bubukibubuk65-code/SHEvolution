import {
  ArrowRight,
  Globe,
  HeartHandshake,
  Home,
  Scale,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { AppView, LanguageCode, ServiceCategory } from '../types/domain';
import { DemoNoticeBar } from './DemoNoticeBar';

interface LandingPageProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onBrowseSupport: (category?: ServiceCategory) => void;
  onNavigate: (view: AppView) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_support_sanctuary_1796134054470.jpg';

const CATEGORY_CARDS: Array<{
  category: ServiceCategory;
  icon: typeof Stethoscope;
}> = [
  { category: ServiceCategory.Healthcare, icon: Stethoscope },
  { category: ServiceCategory.LegalSupport, icon: Scale },
  { category: ServiceCategory.Counseling, icon: HeartHandshake },
  { category: ServiceCategory.SafeAccommodation, icon: Home },
  { category: ServiceCategory.GeneralSupport, icon: Users },
];

export function LandingPage({
  language,
  onLanguageChange,
  onBrowseSupport,
  onNavigate,
}: LandingPageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const t = TRANSLATIONS[language];

  return (
    <div className="bg-white">
      {/* Utility Language Strip below header */}
      <div className="border-b border-slate-100 bg-violet-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            {t.tagline}
          </p>
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg"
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
      </div>

      {/* Hero Split Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-violet-900 tracking-normal mb-3">
              {t.brandName} · Ethiopia Support Pathways
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-950 leading-[1.15] mb-5"
              style={{ textWrap: 'balance' }}
            >
              {t.landing.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mb-8">
              {t.landing.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <button
                type="button"
                onClick={() => onBrowseSupport()}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-violet-800"
              >
                <span>{t.landing.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="inline-flex items-center px-4 py-3 text-sm font-semibold text-slate-800 hover:text-violet-900 border border-slate-300 hover:border-violet-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-700"
              >
                {t.landing.secondaryCta}
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">
              {t.landing.trustCaption}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-violet-50">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Calm Ethiopian community support center sanctuary with warm sunlight and lavender seating"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-violet-100 via-white to-slate-100">
                  <HeartHandshake className="w-12 h-12 text-violet-800 mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-slate-900">
                    {t.brandName}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">{t.tagline}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <DemoNoticeBar language={language} />
        </div>
      </section>

      {/* How Never a Dead End Works */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              {t.landing.howItWorksTitle}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {t.landing.howItWorksIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.landing.steps.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono-tabular text-sm font-semibold text-violet-900 mb-3">
                    {step.num}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-slate-950 mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Categories */}
      <section className="border-t border-slate-200 bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight mb-2">
              {t.landing.categoriesTitle}
            </h2>
            <p className="text-base text-slate-600">{t.landing.categoriesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORY_CARDS.map(({ category, icon: Icon }) => (
              <button
                key={category}
                type="button"
                onClick={() => onBrowseSupport(category)}
                className="text-left group border border-slate-200 hover:border-violet-400 bg-white hover:bg-violet-50/40 rounded-xl p-6 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon
                    className="w-5 h-5 text-violet-900"
                    aria-hidden="true"
                  />
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-violet-900 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-950 mb-1.5">
                  {t.categories[category]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.categoryDescriptions[category]}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Strip */}
      <section className="border-t border-slate-200 bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck className="w-5 h-5 text-violet-300" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-white">
                {t.landing.privacyStripTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.landing.privacyStripBody}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="self-start md:self-center px-5 py-2.5 text-sm font-semibold text-slate-950 bg-violet-100 hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            {t.landing.privacyStripLink}
          </button>
        </div>
      </section>
    </div>
  );
}
