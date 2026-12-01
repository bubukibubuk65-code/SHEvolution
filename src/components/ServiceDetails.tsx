import {
  AlertCircle,
  ArrowLeft,
  Check,
  Clock,
  Globe,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { DemoReferralRequest, LanguageCode, ServiceRecord } from '../types/domain';
import { NeverADeadEnd } from './NeverADeadEnd';
import { ReferralConsentModal } from './ReferralConsentModal';
import { VerificationIndicator } from './VerificationIndicator';

interface ServiceDetailsProps {
  service: ServiceRecord;
  allServices: ServiceRecord[];
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  initialDeadEndOpen: boolean;
  excludedServiceIds: string[];
  onBackToFinder: () => void;
  onSelectAlternative: (serviceId: string) => void;
  onMarkServiceUnavailable: (serviceId: string) => void;
  onResetExcluded: () => void;
  onCreateDemoReferral: (
    input: Omit<DemoReferralRequest, 'id' | 'submittedAt' | 'status' | 'isDemoData'>
  ) => void;
  onOpenProviderPortal: () => void;
}

export function ServiceDetails({
  service,
  allServices,
  language,
  onLanguageChange,
  initialDeadEndOpen,
  excludedServiceIds,
  onBackToFinder,
  onSelectAlternative,
  onMarkServiceUnavailable,
  onResetExcluded,
  onCreateDemoReferral,
  onOpenProviderPortal,
}: ServiceDetailsProps) {
  const [showDeadEnd, setShowDeadEnd] = useState(initialDeadEndOpen);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const deadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShowDeadEnd(initialDeadEndOpen);
  }, [initialDeadEndOpen, service.id]);

  const t = TRANSLATIONS[language];
  const displayName = language === 'am' ? service.nameAm : service.name;
  const displaySummary = language === 'am' ? service.summaryAm : service.summary;
  const displayContact = language === 'am' ? service.contactMethodAm : service.contactMethod;
  const displayHours = language === 'am' ? service.operatingHoursAm : service.operatingHours;
  const displayAccessNotes =
    language === 'am' ? service.accessibility.notesAm : service.accessibility.notes;

  const handleCannotAccess = () => {
    onMarkServiceUnavailable(service.id);
    setShowDeadEnd(true);
    setTimeout(() => {
      deadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const accessibilityItems = [
    {
      present: service.accessibility.wheelchairAccessible,
      label: service.accessibility.wheelchairAccessible
        ? t.details.wheelchairYes
        : t.details.wheelchairNo,
    },
    ...(service.accessibility.freeOfCharge
      ? [{ present: true, label: t.details.freeYes }]
      : []),
    ...(service.accessibility.remoteOrPhoneAvailable
      ? [{ present: true, label: t.details.remoteYes }]
      : []),
    ...(service.accessibility.walkInAvailable
      ? [{ present: true, label: t.details.walkInYes }]
      : []),
    ...(service.accessibility.signLanguageOrInterpreter
      ? [{ present: true, label: t.details.signLangYes }]
      : []),
  ];

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] py-8 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top breadcrumb + language */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToFinder}
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-900 hover:text-violet-700"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t.details.backToFinder}
          </button>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                language === 'en' ? 'bg-violet-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                language === 'am' ? 'bg-violet-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              አማርኛ
            </button>
          </div>
        </div>

        {/* Demo warning */}
        <div className="border border-violet-200 bg-violet-50/70 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-700 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-violet-900 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.details.demoRecordNotice}</span>
        </div>

        {/* Main Service Card */}
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              <span className="font-semibold text-violet-900">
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
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight mb-3">
              {displayName}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
              {displaySummary}
            </p>
          </div>

          {/* Core Attributes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-violet-900 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {t.details.regionTown}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-0.5">
                    {service.town}, {service.region}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-violet-900 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {t.details.languagesSupported}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-0.5">
                    {service.languages.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-violet-900 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {t.details.contactMethod}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-0.5">{displayContact}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-violet-900 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {t.details.operatingHours}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-0.5">{displayHours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <h2 className="text-xs font-semibold text-slate-500 mb-2">
                  {t.details.accessibilityTitle}
                </h2>
                <p className="text-sm text-slate-800 leading-relaxed mb-3">
                  {displayAccessNotes}
                </p>
                <ul className="space-y-1.5">
                  {accessibilityItems.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-2 text-xs text-slate-700"
                    >
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${
                          item.present ? 'text-violet-800' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h2 className="text-xs font-semibold text-slate-500 mb-2">
                  {t.details.verificationTitle}
                </h2>
                <VerificationIndicator
                  status={service.verificationStatus}
                  lastVerifiedDate={service.lastVerifiedDate}
                  language={language}
                />
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {t.details.verificationExplain}
                </p>
              </div>
            </div>
          </div>

          {/* Primary User Actions */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleCannotAccess}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
            >
              {t.details.cannotAccessBtn}
            </button>

            <button
              type="button"
              onClick={() => setShowConsentModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-violet-950 bg-violet-100 hover:bg-violet-200 border border-violet-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-800"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t.details.prepareReferralBtn}</span>
            </button>
          </div>
        </article>

        {/* Never a Dead End Pathway Engine */}
        {showDeadEnd && (
          <div ref={deadEndRef}>
            <NeverADeadEnd
              failedService={service}
              allServices={allServices}
              excludedServiceIds={excludedServiceIds}
              language={language}
              onSelectAlternative={onSelectAlternative}
              onMarkAlsoUnavailable={(altId) => {
                onMarkServiceUnavailable(altId);
              }}
              onResetExcluded={onResetExcluded}
              onBackToFinder={onBackToFinder}
            />
          </div>
        )}
      </div>

      {showConsentModal && (
        <ReferralConsentModal
          service={service}
          language={language}
          onClose={() => setShowConsentModal(false)}
          onSubmitReferral={onCreateDemoReferral}
          onOpenProviderPortal={() => {
            setShowConsentModal(false);
            onOpenProviderPortal();
          }}
        />
      )}
    </div>
  );
}
