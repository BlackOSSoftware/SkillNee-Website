import { env } from './env';

export interface OfficeAddress {
  name?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}

export interface SiteContact {
  companyName?: string;
  email?: string;
  phone?: string;
  alternatePhone?: string;
  whatsappNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  gstin?: string;
  isoCertification?: string;
  businessHours?: string;
  secondOffice?: OfficeAddress;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  twitter?: string;
  telegram?: string;
  whatsapp?: string;
}

export interface PublicSiteSettings {
  contact: SiteContact;
  socialLinks: SocialLinks;
}

interface ApiEnvelope<T> {
  success?: boolean;
  data?: T;
}

/** GET /site-settings — public contact/social projection (cached 5 min server-side). */
export async function getPublicSiteSettings(): Promise<PublicSiteSettings | null> {
  const load = (noStore: boolean) =>
    fetch(`${env.apiBaseUrl}/site-settings`, {
      ...(noStore ? { cache: 'no-store' as const } : { next: { revalidate: 300 } }),
      headers: { Accept: 'application/json' },
    });
  try {
    let res = await load(false);
    // Backend may still be starting on first load — retry once uncached so a
    // transient failure isn't pinned in the 5-minute cache.
    if (!res.ok) res = await load(true);
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<PublicSiteSettings>;
    return json.data ?? null;
  } catch {
    try {
      const res = await load(true);
      if (!res.ok) return null;
      const json = (await res.json()) as ApiEnvelope<PublicSiteSettings>;
      return json.data ?? null;
    } catch {
      return null;
    }
  }
}
