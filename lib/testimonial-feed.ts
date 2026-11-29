import { env } from './env';

export type TestimonialSource = 'GOOGLE' | 'SKILLBEE';
export type TestimonialFilter = 'all' | 'google' | 'skillbee';

export interface TestimonialReview {
  id: string;
  source: TestimonialSource;
  authorName: string;
  authorProfileImage: string | null;
  authorProfileUrl: string | null;
  reviewText: string;
  rating: number | null;
  publishedAt: string;
  googleMapsReviewUrl: string | null;
  sourceAttribution: string;
}

export interface TestimonialsPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TestimonialsSummary {
  googleReviewCount: number;
  googleAverageRating: number | null;
  skillbeeReviewCount: number;
  googleConfigured: boolean;
  googleLastSyncAt: string | null;
}

export interface TestimonialsFeed {
  reviews: TestimonialReview[];
  pagination: TestimonialsPagination;
  summary: TestimonialsSummary;
}

interface ApiEnvelope<T> {
  success?: boolean;
  data?: T;
}

/** GET /testimonials — unified public feed (SkillBee approved + Google reviews). */
export async function getTestimonialsFeed(params: {
  source?: TestimonialFilter;
  page?: number;
  limit?: number;
}): Promise<TestimonialsFeed | null> {
  const qs = new URLSearchParams();
  if (params.source) qs.set('source', params.source);
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));
  try {
    const res = await fetch(`${env.apiBaseUrl}/testimonials?${qs.toString()}`, {
      next: { revalidate: 300 },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<TestimonialsFeed>;
    return json.data ?? null;
  } catch {
    return null;
  }
}
