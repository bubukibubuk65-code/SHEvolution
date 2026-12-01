import {
  AlternativeRecommendation,
  DeadEndResult,
  FailureReason,
  MatchExplanation,
  ServiceCategory,
  ServiceRecord,
  VerificationStatus,
} from '../types/domain';

const REFERENCE_DATE_MS = new Date('2026-12-01T00:00:00Z').getTime();

function getVerificationDaysAgo(isoDate: string): number {
  const parsed = new Date(isoDate).getTime();
  if (Number.isNaN(parsed)) return 365;
  return Math.max(0, Math.round((REFERENCE_DATE_MS - parsed) / (1000 * 60 * 60 * 24)));
}

export function findAlternativePathways(params: {
  failedService: ServiceRecord;
  allServices: ServiceRecord[];
  excludedServiceIds: string[];
  failureReason?: FailureReason;
  preferredLanguage?: string;
}): DeadEndResult {
  const {
    failedService,
    allServices,
    excludedServiceIds,
    failureReason,
    preferredLanguage,
  } = params;

  const excludedSet = new Set([failedService.id, ...excludedServiceIds]);

  const candidates = allServices.filter((candidate) => {
    if (excludedSet.has(candidate.id)) return false;
    if (candidate.verificationStatus === VerificationStatus.TemporarilyUnavailable) {
      return false;
    }
    return true;
  });

  const scored: AlternativeRecommendation[] = [];

  for (const candidate of candidates) {
    let rankScore = 0;
    const matchReasons: MatchExplanation[] = [];

    const isSameCategory = candidate.category === failedService.category;
    const isGeneralFallback = candidate.category === ServiceCategory.GeneralSupport;

    // Require at least same category OR General Support OR (same region + shared language)
    // when user specifically encountered a barrier, otherwise avoid irrelevant suggestions.
    if (isSameCategory) {
      rankScore += 40;
      matchReasons.push({
        key: 'same_category',
        labelEn: 'Matches the same support category',
        labelAm: 'ተመሳሳይ የድጋፍ ዘርፍ አገልግሎት',
      });
    } else if (isGeneralFallback) {
      rankScore += 18;
      matchReasons.push({
        key: 'related_general_support',
        labelEn: 'General support center able to help coordinate alternatives',
        labelAm: 'አማራጭ መንገዶችን ማመቻቸት የሚችል አጠቃላይ የድጋፍ ማዕከል',
      });
    } else {
      // Unrelated specialized category is not suitable unless nothing else exists; skip to stay honest
      continue;
    }

    // Location proximity
    if (candidate.town === failedService.town) {
      rankScore += 28;
      matchReasons.push({
        key: 'same_town',
        labelEn: `Located in the same town (${candidate.town})`,
        labelAm: `በተመሳሳይ ከተማ (${candidate.town}) የሚገኝ`,
      });
    } else if (candidate.region === failedService.region) {
      rankScore += 18;
      matchReasons.push({
        key: 'same_region',
        labelEn: `Located in the same region (${candidate.region})`,
        labelAm: `በተመሳሳይ ክልል (${candidate.region}) የሚገኝ`,
      });
    } else if (candidate.accessibility.remoteOrPhoneAvailable) {
      rankScore += 10;
      matchReasons.push({
        key: 'remote_option',
        labelEn: 'Offers phone or remote support beyond a single town',
        labelAm: 'ከአንድ ከተማ ውጭ በስልክ ወይም በርቀት ድጋፍ ይሰጣል',
      });
    }

    // Language overlap
    const targetLangs = preferredLanguage && preferredLanguage !== 'ALL'
      ? [preferredLanguage]
      : failedService.languages;

    const sharedLangs = candidate.languages.filter((lang) => targetLangs.includes(lang));
    if (sharedLangs.length > 0) {
      rankScore += 16 + Math.min(sharedLangs.length * 2, 6);
      matchReasons.push({
        key: 'shared_language',
        labelEn: `Supports ${sharedLangs.slice(0, 2).join(' & ')}`,
        labelAm: `በ${sharedLangs.slice(0, 2).join(' እና ')} ቋንቋ አገልግሎት ይሰጣል`,
      });
    } else if (failureReason === FailureReason.LanguageBarrier) {
      // Penalize if user specifically hit a language barrier and no preferred language matches
      rankScore -= 8;
    }

    // Accessibility alignment
    if (failureReason === FailureReason.AccessibilityBarrier) {
      if (candidate.accessibility.wheelchairAccessible) {
        rankScore += 20;
        matchReasons.push({
          key: 'wheelchair_accessible',
          labelEn: 'Step-free / wheelchair accessible entry',
          labelAm: 'ለዊልቸር ምቹ የሆነ መግቢያ አለው',
        });
      }
      if (candidate.accessibility.remoteOrPhoneAvailable) {
        rankScore += 12;
      }
    } else if (failureReason === FailureReason.TooFarOrClosed) {
      if (candidate.accessibility.remoteOrPhoneAvailable) {
        rankScore += 15;
        if (!matchReasons.some((r) => r.key === 'remote_option')) {
          matchReasons.push({
            key: 'remote_option',
            labelEn: 'Available by phone or remote consultation',
            labelAm: 'በስልክ ወይም በርቀት ምክር የማግኘት አማራጭ አለው',
          });
        }
      }
    }

    if (candidate.accessibility.freeOfCharge) {
      rankScore += 6;
      matchReasons.push({
        key: 'free_service',
        labelEn: 'Listed as free of charge',
        labelAm: 'ከክፍያ ነጻ አገልግሎት',
      });
    }

    // Verification freshness
    const daysAgo = getVerificationDaysAgo(candidate.lastVerifiedDate);
    if (
      candidate.verificationStatus === VerificationStatus.Verified &&
      daysAgo <= 30
    ) {
      rankScore += 14;
      matchReasons.push({
        key: 'recently_verified',
        labelEn: `Recently verified (${candidate.lastVerifiedDate})`,
        labelAm: `በቅርቡ የተረጋገጠ (${candidate.lastVerifiedDate})`,
      });
    } else if (candidate.verificationStatus === VerificationStatus.NeedsReview) {
      rankScore -= 10;
    }

    // Minimum suitability threshold so we don't force weak matches
    if (rankScore >= 24 && matchReasons.length >= 2) {
      scored.push({
        service: candidate,
        matchReasons: matchReasons.slice(0, 4),
        rankScore,
      });
    }
  }

  scored.sort((a, b) => b.rankScore - a.rankScore);
  const topAlternatives = scored.slice(0, 3);

  if (topAlternatives.length === 0) {
    return {
      alternatives: [],
      excludedCount: excludedSet.size,
      honestNoticeEn:
        'No other suitable alternative in our current fictional demo directory matches this category, availability, and safety profile after excluding the service(s) you could not access. We will never show a poor match just to fill the screen.',
      honestNoticeAm:
        'መድረስ ያልቻሉትን አገልግሎት ካስወገድን በኋላ በአሁኑ የማሳያ መዝገብ ውስጥ ተመሳሳይ እና ተስማሚ አማራጭ አልተገኘም። ተገቢ ያልሆነ መረጃ አንሰጥም።',
    };
  }

  return {
    alternatives: topAlternatives,
    excludedCount: excludedSet.size,
  };
}
