import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { LanguageCode, VerificationStatus } from '../types/domain';

interface VerificationIndicatorProps {
  status: VerificationStatus;
  lastVerifiedDate: string;
  language: LanguageCode;
  showDate?: boolean;
}

export function VerificationIndicator({
  status,
  lastVerifiedDate,
  language,
  showDate = true,
}: VerificationIndicatorProps) {
  const t = TRANSLATIONS[language];

  const config = {
    [VerificationStatus.Verified]: {
      icon: CheckCircle2,
      textClass: 'text-emerald-800',
    },
    [VerificationStatus.NeedsReview]: {
      icon: Clock,
      textClass: 'text-amber-800',
    },
    [VerificationStatus.TemporarilyUnavailable]: {
      icon: AlertCircle,
      textClass: 'text-rose-800',
    },
  }[status];

  const Icon = config.icon;

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
      <Icon className={`w-3.5 h-3.5 shrink-0 ${config.textClass}`} aria-hidden="true" />
      <span className={config.textClass}>{t.verification[status]}</span>
      {showDate && (
        <>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="font-mono-tabular text-slate-600">{lastVerifiedDate}</span>
        </>
      )}
    </span>
  );
}
