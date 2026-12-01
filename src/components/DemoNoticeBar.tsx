import { Info } from 'lucide-react';
import { LanguageCode } from '../types/domain';
import { TRANSLATIONS } from '../i18n/translations';

interface DemoNoticeBarProps {
  language: LanguageCode;
  compact?: boolean;
}

export function DemoNoticeBar({ language, compact = false }: DemoNoticeBarProps) {
  const t = TRANSLATIONS[language].demoBanner;

  return (
    <div
      role="note"
      className={`border border-violet-200 bg-violet-50/70 text-slate-800 rounded-lg ${
        compact ? 'px-4 py-2.5 text-xs' : 'px-5 py-3.5 text-sm'
      }`}
    >
      <div className="flex items-start gap-3">
        <Info className="w-4 h-4 text-violet-800 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold text-violet-950 mr-2">{t.label}</span>
          <span aria-hidden="true" className="text-violet-400 mr-2">
            ·
          </span>
          <span className="text-slate-700">{t.description}</span>
        </p>
      </div>
    </div>
  );
}
