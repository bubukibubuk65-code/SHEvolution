import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Database,
  Edit3,
  Globe,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import {
  DemoReferralRequest,
  LanguageCode,
  ReferralStatus,
  ServiceRecord,
  VerificationStatus,
} from '../types/domain';
import { DemoNoticeBar } from './DemoNoticeBar';
import { ServiceFormModal } from './ServiceFormModal';
import { VerificationIndicator } from './VerificationIndicator';

interface ProviderDashboardProps {
  services: ServiceRecord[];
  referrals: DemoReferralRequest[];
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onSaveService: (record: ServiceRecord) => void;
  onDeleteService: (serviceId: string) => void;
  onVerifyToday: (serviceId: string, status: VerificationStatus) => void;
  onUpdateReferralStatus: (referralId: string, status: ReferralStatus) => void;
  onResetDemoData: () => void;
  onExitProviderPortal: () => void;
}

export function ProviderDashboard({
  services,
  referrals,
  language,
  onLanguageChange,
  onSaveService,
  onDeleteService,
  onVerifyToday,
  onUpdateReferralStatus,
  onResetDemoData,
  onExitProviderPortal,
}: ProviderDashboardProps) {
  const [activeTab, setActiveTab] = useState<'services' | 'referrals'>('services');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingRecord, setEditingRecord] = useState<ServiceRecord | undefined>(undefined);
  const [formOpen, setFormOpen] = useState(false);

  const t = TRANSLATIONS[language];

  const stats = useMemo(() => {
    const verified = services.filter(
      (s) => s.verificationStatus === VerificationStatus.Verified
    ).length;
    const needsReview = services.filter(
      (s) => s.verificationStatus === VerificationStatus.NeedsReview
    ).length;
    return {
      total: services.length,
      verified,
      needsReview,
      referralsCount: referrals.length,
    };
  }, [services, referrals]);

  const filteredServices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) =>
      [s.name, s.nameAm, s.region, s.town, s.category].join(' ').toLowerCase().includes(q)
    );
  }, [services, searchTerm]);

  const openAddModal = () => {
    setEditingRecord(undefined);
    setFormOpen(true);
  };

  const openEditModal = (record: ServiceRecord) => {
    setEditingRecord(record);
    setFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Separated Provider Sidebar */}
      <aside className="lg:w-64 bg-slate-950 text-slate-200 shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
        <div className="p-5 space-y-6">
          <div>
            <p className="font-display text-lg font-bold text-white tracking-tight">
              {t.brandName}
            </p>
            <p className="text-xs text-violet-300 mt-1">{t.provider.badge}</p>
          </div>

          <nav aria-label="Provider navigation" className="space-y-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('services')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeTab === 'services'
                  ? 'bg-violet-900 text-white'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Database className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.provider.tabServices}</span>
              <span className="ml-auto font-mono-tabular text-xs opacity-80">
                {services.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('referrals')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeTab === 'referrals'
                  ? 'bg-violet-900 text-white'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.provider.tabReferrals}</span>
              <span className="ml-auto font-mono-tabular text-xs opacity-80">
                {referrals.length}
              </span>
            </button>
          </nav>
        </div>

        <div className="p-5 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`flex-1 py-1 text-xs font-medium rounded ${
                language === 'en' ? 'bg-violet-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              className={`flex-1 py-1 text-xs font-medium rounded ${
                language === 'am' ? 'bg-violet-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              አማ
            </button>
          </div>

          <button
            type="button"
            onClick={onExitProviderPortal}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.exitProvider}</span>
          </button>
        </div>
      </aside>

      {/* Main Provider Workspace */}
      <main className="flex-1 min-w-0">
        {/* Contextual Workspace Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {t.provider.badge} · {activeTab === 'services' ? t.provider.tabServices : t.provider.tabReferrals}
            </p>
            <h1 className="font-display text-xl font-bold text-slate-950">
              {t.provider.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onResetDemoData}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.provider.resetDemoBtn}</span>
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t.provider.addServiceBtn}</span>
            </button>
          </div>
        </header>

        <div className="p-6 space-y-6 max-w-6xl">
          <DemoNoticeBar language={language} compact />

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-medium text-slate-500">{t.provider.totalRecords}</p>
              <p className="font-mono-tabular text-2xl font-bold text-slate-950 mt-1">
                {stats.total}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-medium text-slate-500">{t.provider.verifiedRecords}</p>
              <p className="font-mono-tabular text-2xl font-bold text-emerald-800 mt-1">
                {stats.verified}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-medium text-slate-500">
                {t.provider.needsReviewRecords}
              </p>
              <p className="font-mono-tabular text-2xl font-bold text-amber-800 mt-1">
                {stats.needsReview}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-medium text-slate-500">
                {t.provider.demoReferralsCount}
              </p>
              <p className="font-mono-tabular text-2xl font-bold text-violet-900 mt-1">
                {stats.referralsCount}
              </p>
            </div>
          </div>

          {activeTab === 'services' ? (
            <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px] max-w-sm">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filter demo records..."
                    aria-label="Filter demo records"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-violet-800"
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Firebase-ready schema · Changes update public Support Finder immediately
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">{t.provider.tableService}</th>
                      <th className="py-3 px-4">{t.provider.tableLocation}</th>
                      <th className="py-3 px-4">{t.provider.tableCategory}</th>
                      <th className="py-3 px-4">{t.provider.tableStatus}</th>
                      <th className="py-3 px-4 text-right">{t.provider.tableVerifiedDate}</th>
                      <th className="py-3 px-4 text-right">{t.provider.tableActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredServices.map((service) => (
                      <tr key={service.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-medium text-slate-950">
                          {language === 'am' ? service.nameAm : service.name}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                          {service.town}, {service.region}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                          {t.categories[service.category]}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <VerificationIndicator
                            status={service.verificationStatus}
                            lastVerifiedDate={service.lastVerifiedDate}
                            language={language}
                            showDate={false}
                          />
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono-tabular text-xs text-slate-600 whitespace-nowrap">
                          {service.lastVerifiedDate}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onVerifyToday(service.id, VerificationStatus.Verified)
                              }
                              title={t.provider.markVerifiedToday}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.provider.markVerifiedToday}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(service)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-md"
                            >
                              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.provider.editBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteService(service.id)}
                              aria-label={`${t.provider.deleteBtn} ${service.name}`}
                              className="inline-flex items-center p-1.5 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-md"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : (
            <section className="space-y-4">
              {referrals.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
                  {t.provider.referralsEmpty}
                </div>
              ) : (
                referrals.map((ref) => (
                  <article
                    key={ref.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          DEMO REFERRAL · {t.referralStatuses[ref.status]} ·{' '}
                          <span className="font-mono-tabular">
                            {ref.submittedAt.slice(0, 10)}
                          </span>
                        </p>
                        <h2 className="font-display text-base font-semibold text-slate-950 mt-0.5">
                          {ref.serviceName}
                        </h2>
                      </div>

                      <div className="flex items-center gap-2">
                        {ref.status === ReferralStatus.PendingReview && (
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateReferralStatus(ref.id, ReferralStatus.Acknowledged)
                            }
                            className="px-3 py-1.5 text-xs font-semibold text-violet-950 bg-violet-100 hover:bg-violet-200 rounded-lg"
                          >
                            {t.provider.acknowledgeBtn}
                          </button>
                        )}
                        {ref.status !== ReferralStatus.FollowedUp && (
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateReferralStatus(ref.id, ReferralStatus.FollowedUp)
                            }
                            className="px-3 py-1.5 text-xs font-semibold text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-lg"
                          >
                            {t.provider.markFollowedUpBtn}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs text-slate-700">
                      <p>
                        <span className="font-semibold text-slate-900">Language:</span>{' '}
                        {ref.preferredLanguage}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">Safe Contact Note:</span>{' '}
                        {ref.safeContactNote}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">Consented Fields:</span>{' '}
                        {ref.consentedFields.join(', ')}
                      </p>
                    </div>
                    {ref.optionalContext && (
                      <p className="text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">Context:</span>{' '}
                        {ref.optionalContext}
                      </p>
                    )}
                  </article>
                ))
              )}
            </section>
          )}
        </div>
      </main>

      {formOpen && (
        <ServiceFormModal
          initialRecord={editingRecord}
          language={language}
          onSave={(record) => {
            onSaveService(record);
            setFormOpen(false);
          }}
          onClose={() => setFormOpen(false)}
        />
      )}
    </div>
  );
}
