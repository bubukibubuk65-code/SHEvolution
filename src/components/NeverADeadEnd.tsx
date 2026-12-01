import { AlertTriangle, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/demoServices';
import { TRANSLATIONS } from '../i18n/translations';
import {
  FailureReason,
  LanguageCode,
  ServiceRecord,
} from '../types/domain';
import { findAlternativePathways } from '../utils/matchingEngine';
import { VerificationIndicator } from './VerificationIndicator';

interface NeverADeadEndProps {
  failedService: ServiceRecord;
  allServices: ServiceRecord[];
  excludedServiceIds: string[];
  language: LanguageCode;
  onSelectAlternative: (serviceId: string) => void;
  onMarkAlsoUnavailable: (serviceId: string) => void;
  onResetExcluded: () => void;
  onBackToFinder: () => void;
}

export function NeverADeadEnd({
  failedService,
  allServices,
  excludedServiceIds,
  language,
  onSelectAlternative,
  onMarkAlsoUnavailable,
  onResetExcluded,
  onBackToFinder,
}: NeverADeadEndProps) {
  const [selectedReason, setSelectedReason] = useState<FailureReason | undefined>(undefined);
  const [preferredLang, setPreferredLang] = useState<string>('ALL');

  const t = TRANSLATIONS[language];

  const result = useMemo(
    () =>
      findAlternativePathways({
        failedService,
        allServices,
        excludedServiceIds,
        failureReason: selectedReason,
        preferredLanguage: preferredLang,
      }),
    [failedService, allServices, excludedServiceIds, selectedReason, preferredLang]
  );

  const excludedServicesList = useMemo(() => {
    const set = new Set([failedService.id, ...excludedServiceIds]);
    return allServices.filter((s) => set.has(s.id));
  }, [allServices, failedService.id, excludedServiceIds]);

  const reasonOptions = Object.values(FailureReason);

  return (
    <section
      aria-labelledby="dead-end-heading"
      className="bg-violet-50/70 border border-violet-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div>
        <p className="text-xs font-semibold text-violet-900 mb-1.5">
          NEVER A DEAD END · DEMO PATHWAY ENGINE
        </p>
        <h2
          id="dead-end-heading"
          className="font-display text-xl sm:text-2xl font-bold text-slate-950 tracking-tight"
        >
          {t.deadEnd.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-700 mt-1.5 max-w-3xl leading-relaxed">
          {t.deadEnd.subtitle}
        </p>
      </div>

      {/* Optional refinement controls */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-end">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-slate-800 mb-2">
              {t.deadEnd.reasonPrompt}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {reasonOptions.map((reason) => {
                const active = selectedReason === reason;
                return (
                  <button
                    key={reason}
                    type="button"
                    onClick={() =>
                      setSelectedReason((prev) => (prev === reason ? undefined : reason))
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      active
                        ? 'bg-violet-900 text-white border-violet-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-violet-400'
                    }`}
                  >
                    {t.failureReasons[reason]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="dead-end-lang-select"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              {t.deadEnd.preferredLangPrompt}
            </label>
            <select
              id="dead-end-lang-select"
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
            >
              <option value="ALL">{t.deadEnd.anyLanguage}</option>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Excluded services trace */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div>
            <span className="font-semibold text-slate-800 mr-1.5">
              {t.deadEnd.excludedNotice}
            </span>
            <span>
              {excludedServicesList
                .map((s) => (language === 'am' ? s.nameAm : s.name))
                .join(' · ')}
            </span>
          </div>
          {excludedServicesList.length > 1 && (
            <button
              type="button"
              onClick={onResetExcluded}
              className="inline-flex items-center gap-1 font-semibold text-violet-900 hover:text-violet-700 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.deadEnd.resetExcluded}
            </button>
          )}
        </div>
      </div>

      {/* Recommendations or Honest Empty Fallback */}
      {result.alternatives.length === 0 ? (
        <div className="bg-white border border-amber-300 rounded-xl p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-950">
                {t.deadEnd.noMatchTitle}
              </h3>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                {language === 'am' ? result.honestNoticeAm : result.honestNoticeEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {excludedServicesList.length > 1 && (
              <button
                type="button"
                onClick={onResetExcluded}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors"
              >
                {t.deadEnd.resetExcluded}
              </button>
            )}
            <button
              type="button"
              onClick={onBackToFinder}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors"
            >
              {t.deadEnd.backToFinder}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {result.alternatives.map((alt, index) => {
            const name = language === 'am' ? alt.service.nameAm : alt.service.name;
            const summary = language === 'am' ? alt.service.summaryAm : alt.service.summary;
            const contact =
              language === 'am' ? alt.service.contactMethodAm : alt.service.contactMethod;

            return (
              <article
                key={alt.service.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      <span className="font-mono-tabular font-semibold text-violet-900">
                        0{index + 1}.
                      </span>{' '}
                      <span className="text-violet-900 font-semibold">
                        {t.categories[alt.service.category]}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>
                        {alt.service.town}, {alt.service.region}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>DEMO DATA</span>
                    </p>
                    <h3 className="font-display text-lg font-semibold text-slate-950">
                      {name}
                    </h3>
                  </div>

                  <VerificationIndicator
                    status={alt.service.verificationStatus}
                    lastVerifiedDate={alt.service.lastVerifiedDate}
                    language={language}
                  />
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{summary}</p>

                {/* Why this alternative matches */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                  <p className="text-xs font-semibold text-slate-800 mb-2">
                    {t.deadEnd.whyItMatches}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {alt.matchReasons.map((reason) => (
                      <li
                        key={reason.key}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-violet-800 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{language === 'am' ? reason.labelAm : reason.labelEn}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">
                    {t.details.contactMethod}:
                  </span>{' '}
                  {contact}
                </p>

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onMarkAlsoUnavailable(alt.service.id)}
                    className="text-xs font-medium text-slate-600 hover:text-rose-800 underline underline-offset-4"
                  >
                    {t.deadEnd.markAlsoUnavailable}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAlternative(alt.service.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.deadEnd.inspectAlternative}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
