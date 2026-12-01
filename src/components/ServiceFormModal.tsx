import { X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ETHIOPIA_REGIONS, SUPPORTED_LANGUAGES } from '../data/demoServices';
import { TRANSLATIONS } from '../i18n/translations';
import {
  LanguageCode,
  ServiceCategory,
  ServiceRecord,
  VerificationStatus,
} from '../types/domain';

interface ServiceFormModalProps {
  initialRecord?: ServiceRecord;
  language: LanguageCode;
  onSave: (record: ServiceRecord) => void;
  onClose: () => void;
}

export function ServiceFormModal({
  initialRecord,
  language,
  onSave,
  onClose,
}: ServiceFormModalProps) {
  const t = TRANSLATIONS[language];
  const isEditing = Boolean(initialRecord);

  const [name, setName] = useState(initialRecord?.name ?? '');
  const [nameAm, setNameAm] = useState(initialRecord?.nameAm ?? '');
  const [category, setCategory] = useState<ServiceCategory>(
    initialRecord?.category ?? ServiceCategory.Healthcare
  );
  const [region, setRegion] = useState(initialRecord?.region ?? 'Addis Ababa');
  const [town, setTown] = useState(initialRecord?.town ?? 'Bole');
  const [languages, setLanguages] = useState<string[]>(
    initialRecord?.languages ?? ['Amharic', 'English']
  );
  const [contactMethod, setContactMethod] = useState(
    initialRecord?.contactMethod ?? 'Demo Desk Line +251-11-000-9900'
  );
  const [operatingHours, setOperatingHours] = useState(
    initialRecord?.operatingHours ?? 'Mon–Fri, 08:30–17:00 EAT'
  );
  const [summary, setSummary] = useState(initialRecord?.summary ?? '');
  const [accessNotes, setAccessNotes] = useState(
    initialRecord?.accessibility.notes ?? 'Ground-floor access, free consultation.'
  );
  const [wheelchairAccessible, setWheelchairAccessible] = useState(
    initialRecord?.accessibility.wheelchairAccessible ?? true
  );
  const [freeOfCharge, setFreeOfCharge] = useState(
    initialRecord?.accessibility.freeOfCharge ?? true
  );
  const [remoteOrPhoneAvailable, setRemoteOrPhoneAvailable] = useState(
    initialRecord?.accessibility.remoteOrPhoneAvailable ?? true
  );
  const [walkInAvailable, setWalkInAvailable] = useState(
    initialRecord?.accessibility.walkInAvailable ?? true
  );
  const [signLanguageOrInterpreter, setSignLanguageOrInterpreter] = useState(
    initialRecord?.accessibility.signLanguageOrInterpreter ?? false
  );
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>(
    initialRecord?.verificationStatus ?? VerificationStatus.Verified
  );
  const [lastVerifiedDate, setLastVerifiedDate] = useState(
    initialRecord?.lastVerifiedDate ?? '2026-12-01'
  );
  const [error, setError] = useState('');

  const regionTowns = ETHIOPIA_REGIONS[region] ?? [town];

  const handleRegionChange = (nextRegion: string) => {
    setRegion(nextRegion);
    const list = ETHIOPIA_REGIONS[nextRegion];
    if (list && list.length > 0) {
      setTown(list[0]);
    }
  };

  const toggleLanguage = (lang: string) => {
    setLanguages((prev) =>
      prev.includes(lang) ? prev.filter((item) => item !== lang) : [...prev, lang]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !town.trim() || !contactMethod.trim() || !summary.trim()) {
      setError('Please complete service name, town, contact method, and summary.');
      return;
    }
    if (languages.length === 0) {
      setError('Select at least one supported language.');
      return;
    }

    const finalName = name.trim().includes('(Demo)') ? name.trim() : `${name.trim()} (Demo)`;

    const record: ServiceRecord = {
      id: initialRecord?.id ?? `demo-srv-${Date.now()}`,
      name: finalName,
      nameAm: nameAm.trim() || `${finalName} (ማሳያ)`,
      category,
      region: region.trim(),
      town: town.trim(),
      languages,
      contactMethod: contactMethod.trim(),
      contactMethodAm: initialRecord?.contactMethodAm ?? contactMethod.trim(),
      operatingHours: operatingHours.trim(),
      operatingHoursAm: initialRecord?.operatingHoursAm ?? operatingHours.trim(),
      summary: summary.trim(),
      summaryAm: initialRecord?.summaryAm ?? summary.trim(),
      accessibility: {
        wheelchairAccessible,
        freeOfCharge,
        remoteOrPhoneAvailable,
        walkInAvailable,
        signLanguageOrInterpreter,
        notes: accessNotes.trim(),
        notesAm: initialRecord?.accessibility.notesAm ?? accessNotes.trim(),
      },
      verificationStatus,
      lastVerifiedDate,
      isDemoData: true,
      updatedAt: new Date().toISOString(),
    };

    onSave(record);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-form-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-5 my-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 id="service-form-title" className="font-display text-lg font-bold text-slate-950">
            {isEditing ? t.provider.formTitleEdit : t.provider.formTitleAdd}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.provider.cancel}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Service Name (English, marked Demo)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Hawassa Women Clinic (Demo)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Service Name (Amharic, optional)
              </label>
              <input
                type="text"
                value={nameAm}
                onChange={(e) => setNameAm(e.target.value)}
                placeholder="የአማርኛ ስም (አማራጭ)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.provider.tableCategory}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-violet-800"
              >
                {Object.values(ServiceCategory).map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Region
              </label>
              <select
                value={region}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-violet-800"
              >
                {Object.keys(ETHIOPIA_REGIONS).map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Town
              </label>
              <select
                value={town}
                onChange={(e) => setTown(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-violet-800"
              >
                {regionTowns.map((tw) => (
                  <option key={tw} value={tw}>
                    {tw}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <p className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t.details.languagesSupported}
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const selected = languages.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLanguage(lang)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors ${
                      selected
                        ? 'bg-violet-900 text-white border-violet-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-violet-400'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.details.contactMethod}
              </label>
              <input
                type="text"
                value={contactMethod}
                onChange={(e) => setContactMethod(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.details.operatingHours}
              </label>
              <input
                type="text"
                value={operatingHours}
                onChange={(e) => setOperatingHours(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Service Summary (Fictional Demo Description)
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Briefly describe the fictional support offered..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Accessibility Notes
            </label>
            <input
              type="text"
              value={accessNotes}
              onChange={(e) => setAccessNotes(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
            />
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2.5 text-xs text-slate-700">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={freeOfCharge}
                  onChange={(e) => setFreeOfCharge(e.target.checked)}
                />
                Free of charge
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={wheelchairAccessible}
                  onChange={(e) => setWheelchairAccessible(e.target.checked)}
                />
                Wheelchair accessible
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remoteOrPhoneAvailable}
                  onChange={(e) => setRemoteOrPhoneAvailable(e.target.checked)}
                />
                Phone / remote available
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={walkInAvailable}
                  onChange={(e) => setWalkInAvailable(e.target.checked)}
                />
                Walk-in available
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={signLanguageOrInterpreter}
                  onChange={(e) => setSignLanguageOrInterpreter(e.target.checked)}
                />
                Sign language / interpreter
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.provider.tableStatus}
              </label>
              <select
                value={verificationStatus}
                onChange={(e) => setVerificationStatus(e.target.value as VerificationStatus)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-violet-800"
              >
                {Object.values(VerificationStatus).map((st) => (
                  <option key={st} value={st}>
                    {t.verification[st]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.provider.tableVerifiedDate}
              </label>
              <input
                type="date"
                value={lastVerifiedDate}
                onChange={(e) => setLastVerifiedDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:border-violet-800"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              {t.provider.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg"
            >
              {t.provider.saveRecord}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
