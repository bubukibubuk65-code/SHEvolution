import { INITIAL_DEMO_REFERRALS, INITIAL_DEMO_SERVICES } from '../data/demoServices';
import {
  DemoReferralRequest,
  ReferralStatus,
  ServiceRecord,
  VerificationStatus,
} from '../types/domain';

/**
 * Repository contract designed for future Firebase Firestore integration.
 *
 * Planned Firestore Collections:
 * - `services/{serviceId}` -> ServiceRecord documents
 * - `referrals/{referralId}` -> DemoReferralRequest / consented referral documents
 * - `providers/{uid}` -> Verified provider profile & role claims via Firebase Auth
 */
export interface ISupportRepository {
  getServices(): ServiceRecord[];
  saveService(record: ServiceRecord): ServiceRecord[];
  deleteService(serviceId: string): ServiceRecord[];
  updateVerification(
    serviceId: string,
    status: VerificationStatus,
    verifiedDate: string
  ): ServiceRecord[];
  getReferrals(): DemoReferralRequest[];
  createDemoReferral(
    input: Omit<DemoReferralRequest, 'id' | 'submittedAt' | 'status' | 'isDemoData'>
  ): DemoReferralRequest[];
  updateReferralStatus(referralId: string, status: ReferralStatus): DemoReferralRequest[];
  resetDemoState(): { services: ServiceRecord[]; referrals: DemoReferralRequest[] };
}

const SERVICES_STORAGE_KEY = 'shevolution_demo_services_v1';
const REFERRALS_STORAGE_KEY = 'shevolution_demo_referrals_v1';

/**
 * Local demo repository backed by browser sessionStorage (so browsing stays
 * transient to the tab and clears when closed, aligning with shared-device caution).
 * Replace this class with a FirestoreSupportRepository when connecting Firebase.
 */
export class DemoSupportRepository implements ISupportRepository {
  private loadServices(): ServiceRecord[] {
    try {
      const raw = window.sessionStorage.getItem(SERVICES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ServiceRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
    return [...INITIAL_DEMO_SERVICES];
  }

  private persistServices(services: ServiceRecord[]): void {
    try {
      window.sessionStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(services));
    } catch {
      // Ignore storage access restrictions
    }
  }

  private loadReferrals(): DemoReferralRequest[] {
    try {
      const raw = window.sessionStorage.getItem(REFERRALS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoReferralRequest[];
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
    return [...INITIAL_DEMO_REFERRALS];
  }

  private persistReferrals(referrals: DemoReferralRequest[]): void {
    try {
      window.sessionStorage.setItem(REFERRALS_STORAGE_KEY, JSON.stringify(referrals));
    } catch {
      // Ignore storage access restrictions
    }
  }

  getServices(): ServiceRecord[] {
    return this.loadServices();
  }

  saveService(record: ServiceRecord): ServiceRecord[] {
    const current = this.loadServices();
    const index = current.findIndex((item) => item.id === record.id);
    const next =
      index >= 0
        ? current.map((item) => (item.id === record.id ? record : item))
        : [record, ...current];
    this.persistServices(next);
    return next;
  }

  deleteService(serviceId: string): ServiceRecord[] {
    const next = this.loadServices().filter((item) => item.id !== serviceId);
    this.persistServices(next);
    return next;
  }

  updateVerification(
    serviceId: string,
    status: VerificationStatus,
    verifiedDate: string
  ): ServiceRecord[] {
    const next = this.loadServices().map((item) =>
      item.id === serviceId
        ? {
            ...item,
            verificationStatus: status,
            lastVerifiedDate: verifiedDate,
            updatedAt: new Date().toISOString(),
          }
        : item
    );
    this.persistServices(next);
    return next;
  }

  getReferrals(): DemoReferralRequest[] {
    return this.loadReferrals();
  }

  createDemoReferral(
    input: Omit<DemoReferralRequest, 'id' | 'submittedAt' | 'status' | 'isDemoData'>
  ): DemoReferralRequest[] {
    const newReferral: DemoReferralRequest = {
      ...input,
      id: `demo-ref-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: ReferralStatus.PendingReview,
      isDemoData: true,
    };
    const next = [newReferral, ...this.loadReferrals()];
    this.persistReferrals(next);
    return next;
  }

  updateReferralStatus(
    referralId: string,
    status: ReferralStatus
  ): DemoReferralRequest[] {
    const next = this.loadReferrals().map((ref) =>
      ref.id === referralId ? { ...ref, status } : ref
    );
    this.persistReferrals(next);
    return next;
  }

  resetDemoState(): { services: ServiceRecord[]; referrals: DemoReferralRequest[] } {
    const services = [...INITIAL_DEMO_SERVICES];
    const referrals = [...INITIAL_DEMO_REFERRALS];
    this.persistServices(services);
    this.persistReferrals(referrals);
    return { services, referrals };
  }
}

export const supportRepository: ISupportRepository = new DemoSupportRepository();
