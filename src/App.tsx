import { useEffect, useMemo, useState } from 'react';
import { ConsentPrivacyPage } from './components/ConsentPrivacyPage';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { ProviderDashboard } from './components/ProviderDashboard';
import { PublicHeader } from './components/PublicHeader';
import { ServiceDetails } from './components/ServiceDetails';
import { SupportFinder } from './components/SupportFinder';
import { supportRepository } from './services/serviceRepository';
import {
  AppView,
  DemoReferralRequest,
  LanguageCode,
  ReferralStatus,
  ServiceCategory,
  ServiceRecord,
  VerificationStatus,
} from './types/domain';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [services, setServices] = useState<ServiceRecord[]>(() =>
    supportRepository.getServices()
  );
  const [referrals, setReferrals] = useState<DemoReferralRequest[]>(() =>
    supportRepository.getReferrals()
  );

  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'ALL'>('ALL');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [initialDeadEndOpen, setInitialDeadEndOpen] = useState(false);
  const [excludedServiceIds, setExcludedServiceIds] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentView, selectedServiceId]);

  const activeService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? null,
    [services, selectedServiceId]
  );

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
  };

  const handleBrowseSupport = (category?: ServiceCategory) => {
    setSelectedCategory(category ?? 'ALL');
    setCurrentView('finder');
  };

  const handleSelectService = (serviceId: string, triggerDeadEnd = false) => {
    setSelectedServiceId(serviceId);
    setInitialDeadEndOpen(triggerDeadEnd);
    if (triggerDeadEnd) {
      setExcludedServiceIds((prev) =>
        prev.includes(serviceId) ? prev : [...prev, serviceId]
      );
    }
    setCurrentView('details');
  };

  const handleMarkServiceUnavailable = (serviceId: string) => {
    setExcludedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
  };

  const handleResetExcluded = () => {
    if (selectedServiceId) {
      setExcludedServiceIds([selectedServiceId]);
    } else {
      setExcludedServiceIds([]);
    }
  };

  const handleSaveService = (record: ServiceRecord) => {
    setServices(supportRepository.saveService(record));
  };

  const handleDeleteService = (serviceId: string) => {
    const next = supportRepository.deleteService(serviceId);
    setServices(next);
    if (selectedServiceId === serviceId) {
      setSelectedServiceId(null);
      if (currentView === 'details') {
        setCurrentView('finder');
      }
    }
  };

  const handleVerifyToday = (serviceId: string, status: VerificationStatus) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    setServices(supportRepository.updateVerification(serviceId, status, todayIso));
  };

  const handleCreateDemoReferral = (
    input: Omit<DemoReferralRequest, 'id' | 'submittedAt' | 'status' | 'isDemoData'>
  ) => {
    setReferrals(supportRepository.createDemoReferral(input));
  };

  const handleUpdateReferralStatus = (referralId: string, status: ReferralStatus) => {
    setReferrals(supportRepository.updateReferralStatus(referralId, status));
  };

  const handleResetDemoData = () => {
    const reset = supportRepository.resetDemoState();
    setServices(reset.services);
    setReferrals(reset.referrals);
    setExcludedServiceIds([]);
  };

  // Dedicated, separated Provider Dashboard view
  if (currentView === 'provider') {
    return (
      <ProviderDashboard
        services={services}
        referrals={referrals}
        language={language}
        onLanguageChange={setLanguage}
        onSaveService={handleSaveService}
        onDeleteService={handleDeleteService}
        onVerifyToday={handleVerifyToday}
        onUpdateReferralStatus={handleUpdateReferralStatus}
        onResetDemoData={handleResetDemoData}
        onExitProviderPortal={() => handleNavigate('landing')}
      />
    );
  }

  // Public user-facing views
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <PublicHeader
        currentView={currentView}
        language={language}
        onNavigate={handleNavigate}
        onStartBrowse={() => handleBrowseSupport()}
      />

      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage
            language={language}
            onLanguageChange={setLanguage}
            onBrowseSupport={handleBrowseSupport}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'finder' && (
          <SupportFinder
            services={services}
            language={language}
            onLanguageChange={setLanguage}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onSelectService={handleSelectService}
          />
        )}

        {currentView === 'details' && activeService && (
          <ServiceDetails
            service={activeService}
            allServices={services}
            language={language}
            onLanguageChange={setLanguage}
            initialDeadEndOpen={initialDeadEndOpen}
            excludedServiceIds={excludedServiceIds}
            onBackToFinder={() => handleNavigate('finder')}
            onSelectAlternative={(altId) => handleSelectService(altId, false)}
            onMarkServiceUnavailable={handleMarkServiceUnavailable}
            onResetExcluded={handleResetExcluded}
            onCreateDemoReferral={handleCreateDemoReferral}
            onOpenProviderPortal={() => handleNavigate('provider')}
          />
        )}

        {currentView === 'details' && !activeService && (
          <SupportFinder
            services={services}
            language={language}
            onLanguageChange={setLanguage}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onSelectService={handleSelectService}
          />
        )}

        {currentView === 'privacy' && (
          <ConsentPrivacyPage
            language={language}
            onLanguageChange={setLanguage}
            onBrowseSupport={() => handleBrowseSupport()}
          />
        )}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
