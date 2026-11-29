import { env } from './env';

export interface CompanyStatistics {
  yearsInBusiness: number;
  students: number;
  placements: number;
  lecturers: number;
  staff: number;
  courses: number;
  updatedAt?: string;
}

interface ApiEnvelope<T> {
  success?: boolean;
  data?: T;
}

/** GET /company-statistics — public counters for the Why SkillBee page. */
export async function getPublicCompanyStatistics(): Promise<CompanyStatistics | null> {
  try {
    const res = await fetch(`${env.apiBaseUrl}/company-statistics`, {
      next: { revalidate: 300 },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<CompanyStatistics>;
    return json.data ?? null;
  } catch {
    return null;
  }
}
