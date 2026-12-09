import { env } from './env';

export interface PublicServiceCta {
  text: string;
  url: string;
  style: 'primary' | 'secondary' | 'outline';
}

export interface PublicServiceSectionItem {
  icon?: string;
  title?: string;
  heading?: string;
  description?: string;
  text?: string;
  bullets?: string[];
  link?: string;
  linkText?: string;
  image?: string;
  imageAlt?: string;
  value?: string;
  label?: string;
  question?: string;
  answer?: string;
  step?: number;
}

export interface PublicServiceSection {
  _id?: string;
  type: string;
  heading: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  layout: string;
  align: 'left' | 'center';
  background: 'default' | 'surface' | 'navy' | 'brand';
  visible: boolean;
  order: number;
  items: PublicServiceSectionItem[];
  faqs: { question: string; answer: string }[];
  stats: { value: string; label: string; description?: string }[];
  cta?: PublicServiceCta;
  backgroundImage: string;
  richText: string;
}

export interface PublicServiceSeo {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  robotsIndex?: boolean;
  robotsFollow?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  focusKeyword?: string;
  schemaType?: string;
  schemaData?: Record<string, unknown>;
  imageAlt?: string;
}

export interface PublicServiceCard {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  heroImage: string;
  heroImageAlt: string;
  category: { id: string; name: string; slug: string } | null;
  template: string;
  isFeatured: boolean;
  primaryCTA: PublicServiceCta;
  seo: { metaTitle: string; metaDescription: string; ogImage: string };
}

export interface PublicServiceDetail {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  category: { id: string; name: string; slug: string } | null;
  template: string;
  designSettings: { accentColor?: string; heroLayout?: string };
  sections: PublicServiceSection[];
  primaryCTA: PublicServiceCta;
  secondaryCTA: PublicServiceCta;
  isFeatured: boolean;
  publishedAt?: string;
  updatedAt?: string;
}

export interface PublicServiceDetailResponse {
  service: PublicServiceDetail;
  related: PublicServiceCard[];
  seo: PublicServiceSeo;
  path: string;
}

export interface PublicServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface PublicServicesSettings {
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  showCategoryFilter: boolean;
  pageSEO: PublicServiceSeo;
}

export interface NavbarService {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  href: string;
}

interface ApiEnvelope<T> {
  success?: boolean;
  data?: T;
}

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

async function apiGet<T>(path: string, revalidate = 300): Promise<T | null> {
  try {
    const res = await fetch(`${env.apiBaseUrl}${path}`, {
      next: { revalidate },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<T>;
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function getPublicServices(params: { page?: number; limit?: number; category?: string; featured?: string } = {}) {
  const sp = new URLSearchParams();
  if (params.page) sp.set('page', String(params.page));
  if (params.limit) sp.set('limit', String(params.limit));
  if (params.category) sp.set('category', params.category);
  if (params.featured) sp.set('featured', params.featured);
  const qs = sp.toString();
  try {
    const res = await fetch(`${env.apiBaseUrl}/public/services${qs ? `?${qs}` : ''}`, {
      next: { revalidate: 120 },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return { services: [] as PublicServiceCard[], pagination: null as PaginationMeta | null };
    const json = (await res.json()) as {
      data?: { services?: PublicServiceCard[] };
      pagination?: PaginationMeta;
    };
    return { services: json.data?.services ?? [], pagination: json.pagination ?? null };
  } catch {
    return { services: [] as PublicServiceCard[], pagination: null };
  }
}

export async function getPublicServiceBySlug(slug: string): Promise<PublicServiceDetailResponse | null> {
  return apiGet<PublicServiceDetailResponse>(`/public/services/${encodeURIComponent(slug)}`, 120);
}

export async function getNavbarServices(): Promise<NavbarService[]> {
  const data = await apiGet<{ services: NavbarService[] }>('/public/services-navbar', 120);
  return data?.services ?? [];
}

export async function getPublicServiceCategories(): Promise<PublicServiceCategory[]> {
  const data = await apiGet<{ categories: PublicServiceCategory[] }>('/public/service-categories', 300);
  return data?.categories ?? [];
}

export async function getPublicServicesSettings(): Promise<PublicServicesSettings | null> {
  return apiGet<PublicServicesSettings>('/public/services-settings', 120);
}
