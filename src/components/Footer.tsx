import { TRANSLATIONS } from '../i18n/translations';
import { AppView, LanguageCode } from '../types/domain';

interface FooterProps {
  language: LanguageCode;
  onNavigate: (view: AppView) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-semibold text-slate-900">
            {t.footer.notice}
          </p>
          <p className="text-xs text-slate-600">{t.footer.disclaimer}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="hover:text-violet-900"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('finder')}
            className="hover:text-violet-900"
          >
            {t.nav.finder}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="hover:text-violet-900"
          >
            {t.nav.privacy}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('provider')}
            className="hover:text-violet-900"
          >
            {t.nav.provider}
          </button>
        </div>
      </div>
    </footer>
  );
}
