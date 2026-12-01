import { EyeOff, Globe, Lock, ShieldAlert, Smartphone, UserCheck } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { LanguageCode } from '../types/domain';
import { DemoNoticeBar } from './DemoNoticeBar';

interface ConsentPrivacyPageProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onBrowseSupport: () => void;
}

export function ConsentPrivacyPage({
  language,
  onLanguageChange,
  onBrowseSupport,
}: ConsentPrivacyPageProps) {
  const t = TRANSLATIONS[language];

  const sections = [
    {
      icon: EyeOff,
      title: t.privacy.anonymousTitle,
      body: t.privacy.anonymousBody,
    },
    {
      icon: UserCheck,
      title: t.privacy.consentTitle,
      body: t.privacy.consentBody,
    },
    {
      icon: Lock,
      title: t.privacy.minimalDataTitle,
      body: t.privacy.minimalDataBody,
    },
    {
      icon: Smartphone,
      title: t.privacy.sharedDeviceTitle,
      body: t.privacy.sharedDeviceBody,
    },
    {
      icon: ShieldAlert,
      title: t.privacy.limitationsTitle,
      body: t.privacy.limitationsBody,
    },
  ];

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {t.privacy.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              {t.privacy.subtitle}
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

        <DemoNoticeBar language={language} compact />

        <div className="space-y-4">
          {sections.map(({ icon: Icon, title, body }) => (
            <section
              key={title}
              className="bg-white border border-slate-200 rounded-xl p-6 flex items-start gap-4"
            >
              <Icon className="w-5 h-5 text-violet-900 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-950 mb-1.5">
                  {title}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{body}</p>
              </div>
            </section>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBrowseSupport}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-900 hover:bg-violet-800 rounded-lg transition-colors"
          >
            {t.nav.browseSupport}
          </button>
        </div>
      </div>
    </div>
  );
}
