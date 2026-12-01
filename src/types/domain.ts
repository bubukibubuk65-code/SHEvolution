export type LanguageCode = 'en' | 'am';

export enum ServiceCategory {
  Healthcare = 'healthcare',
  LegalSupport = 'legal_support',
  Counseling = 'counseling',
  SafeAccommodation = 'safe_accommodation',
  GeneralSupport = 'general_support',
}

export enum VerificationStatus {
  Verified = 'verified',
  NeedsReview = 'needs_review',
  TemporarilyUnavailable = 'temporarily_unavailable',
}

export enum FailureReason {
  Unreachable = 'unreachable',
  TooFarOrClosed = 'too_far_or_closed',
  LanguageBarrier = 'language_barrier',
  AccessibilityBarrier = 'accessibility_barrier',
  PreferAnotherOption = 'prefer_another_option',
}

export enum ReferralStatus {
  PendingReview = 'pending_review',
  Acknowledged = 'acknowledged',
  FollowedUp = 'followed_up',
}

export type AppView =
  | 'landing'
  | 'finder'
  | 'details'
  | 'privacy'
  | 'provider';

export interface AccessibilityProfile {
  wheelchairAccessible: boolean;
  freeOfCharge: boolean;
  remoteOrPhoneAvailable: boolean;
  walkInAvailable: boolean;
  signLanguageOrInterpreter: boolean;
  notes: string;
  notesAm: string;
}

export interface ServiceRecord {
  id: string;
  name: string;
  nameAm: string;
  category: ServiceCategory;
  region: string;
  town: string;
  languages: string[];
  contactMethod: string;
  contactMethodAm: string;
  operatingHours: string;
  operatingHoursAm: string;
  summary: string;
  summaryAm: string;
  accessibility: AccessibilityProfile;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string; // ISO YYYY-MM-DD
  isDemoData: true;
  updatedAt: string;
}

export interface MatchExplanation {
  key:
    | 'same_category'
    | 'related_general_support'
    | 'same_town'
    | 'same_region'
    | 'remote_option'
    | 'shared_language'
    | 'free_service'
    | 'wheelchair_accessible'
    | 'recently_verified';
  labelEn: string;
  labelAm: string;
}

export interface AlternativeRecommendation {
  service: ServiceRecord;
  matchReasons: MatchExplanation[];
  rankScore: number;
}

export interface DeadEndResult {
  alternatives: AlternativeRecommendation[];
  excludedCount: number;
  honestNoticeEn?: string;
  honestNoticeAm?: string;
}

export interface DemoReferralRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  preferredLanguage: string;
  safeContactNote: string;
  optionalContext: string;
  consentConfirmed: boolean;
  consentedFields: string[];
  submittedAt: string;
  status: ReferralStatus;
  isDemoData: true;
}
