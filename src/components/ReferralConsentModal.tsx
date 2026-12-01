import { CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { DemoReferralRequest, LanguageCode, ServiceRecord } from '../types/domain';

interface ReferralConsentModalProps {
  service: ServiceRecord;
  language: LanguageCode;
  onClose: () => void;
  onSubmitReferral: (
    input: Omit<DemoReferralRequest, 'id' | 'submittedAt' | 'status' | 'isDemoData'>
  ) => void;
  onOpenProviderPortal: () => void;
}

export function ReferralConsentModal({
  service,
  language,
  onClose,
  onSubmitReferral,
  onOpenProviderPortal,
}: ReferralConsentModalProps) {
  const t = TRANSLATIONS[language];
  const serviceName = language === 'am' ? service.nameAm : service.name;

  const [preferredLanguage, setPreferredLanguage] = useState(
    service.languages[0] ?? 'Amharic'
  );
  const [safeContactNote, setSafeContactNote] = useState('');
  const [optionalContext, setOptionalContext] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!safeContactNote.trim()) {
      setFormError(
        language === 'am'
          ? 'እባክዎ ደህንነቱ የተጠበቀ የመገናኛ ማስታወሻ ያስገቡ።'
          : 'Please enter a brief safe contact preference note.'
      );
      return;
    }
    if (!consentChecked) {
      setFormError(
        language === 'am'
          ? 'ከመላኩ በፊት የፈቃድ ማረጋገጫ ሳጥኑን መምረጥ ያስፈልጋል።'
          : 'Explicit consent confirmation is required before recording a demo referral.'
      );
      return;
    }

    setFormError('');
    onSubmitReferral({
      serviceId: service.id,
      serviceName: service.name,
      preferredLanguage,
      safeContactNote: safeContactNote.trim(),
      optionalContext: optionalContext.trim(),
      consentConfirmed: true,
      consentedFields: [
        'Preferred Language',
        'Safe Contact Note',
        ...(optionalContext.trim() ? ['Optional Brief Context'] : []),
      ],
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 sm:p-7 space-y-5 my-auto">
        <div className="flex items-start justify-between gap-4">
          <h2
            id="consent-modal-title"
            className="font-display text-xl font-bold text-slate-950"
          >
            {t.consentModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.consentModal.cancelBtn}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-5">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-emerald-950">
                  {t.consentModal.successTitle}
                </h3>
                <p className="text-sm text-emerald-900 mt-1 leading-relaxed">
                  {t.consentModal.successBody}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                {t.consentModal.cancelBtn}
              </button>
              <button
                type="button"
                onClick={onOpenProviderPortal}
                className="px-4 py-2 text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg"
              >
                {t.consentModal.viewInProviderBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-violet-50 border border-violet-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-violet-900 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.consentModal.demoWarning}</span>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
              <p className="text-xs font-semibold text-slate-500">
                {t.consentModal.sharedWithLabel}
              </p>
              <p className="font-semibold text-slate-950">{serviceName}</p>
              <p className="text-xs text-slate-600 pt-1 border-t border-slate-100">
                <span className="font-semibold text-slate-800">
                  {t.consentModal.whatIsSharedTitle}:
                </span>{' '}
                {t.consentModal.preferredLangLabel}, {t.consentModal.safeContactLabel},{' '}
                {t.consentModal.optionalContextLabel}.
              </p>
              <p className="text-xs text-violet-900 font-medium">
                {t.consentModal.whatIsNotShared}
              </p>
            </div>

            <div>
              <label
                htmlFor="consent-lang"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                {t.consentModal.preferredLangLabel}
              </label>
              <select
                id="consent-lang"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
              >
                {service.languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="consent-contact-note"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                {t.consentModal.safeContactLabel}
              </label>
              <input
                id="consent-contact-note"
                type="text"
                value={safeContactNote}
                onChange={(e) => setSafeContactNote(e.target.value)}
                placeholder={t.consentModal.safeContactPlaceholder}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
              />
            </div>

            <div>
              <label
                htmlFor="consent-context"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                {t.consentModal.optionalContextLabel}
              </label>
              <textarea
                id="consent-context"
                rows={2}
                value={optionalContext}
                onChange={(e) => setOptionalContext(e.target.value)}
                placeholder={t.consentModal.optionalContextPlaceholder}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-violet-800 focus:ring-2 focus:ring-violet-200"
              />
            </div>

            <label className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-violet-900 focus:ring-violet-800"
              />
              <span className="text-xs text-slate-800 leading-relaxed">
                {t.consentModal.checkboxLabel}
              </span>
            </label>

            {formError && (
              <p role="alert" className="text-xs font-medium text-rose-700">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                {t.consentModal.cancelBtn}
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors"
              >
                {t.consentModal.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
