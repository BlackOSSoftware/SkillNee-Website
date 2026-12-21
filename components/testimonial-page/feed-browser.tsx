'use client';

import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Loader2, RefreshCw, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { env } from '@/lib/env';
import type {
  TestimonialFilter,
  TestimonialReview,
  TestimonialsFeed,
  TestimonialsSummary,
} from '@/lib/testimonial-feed';
import { ReviewCardAnimated, ReviewCardSkeleton } from './review-card';

const FILTERS: { value: TestimonialFilter; label: string }[] = [
  { value: 'all', label: 'All Reviews' },
  { value: 'google', label: 'Google Reviews' },
  { value: 'skillbee', label: 'SkillBee Reviews' },
];

const PAGE_SIZE = 12;

async function fetchFeed(source: TestimonialFilter, page: number): Promise<TestimonialsFeed> {
  const qs = new URLSearchParams({ source, page: String(page), limit: String(PAGE_SIZE) });
  const res = await fetch(`${env.apiBaseUrl}/testimonials?${qs.toString()}`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  const json = (await res.json()) as { success?: boolean; data?: TestimonialsFeed };
  if (!json.data) throw new Error('Empty response');
  return json.data;
}

function SummaryBar({ summary }: { summary: TestimonialsSummary }) {
  const items = [
    {
      label: 'Google Rating',
      value:
        summary.googleAverageRating != null ? `${summary.googleAverageRating.toFixed(1)} / 5` : '—',
      sub: summary.googleReviewCount > 0 ? `${summary.googleReviewCount} reviews` : 'Not synced yet',
    },
    {
      label: 'SkillBee Reviews',
      value: String(summary.skillbeeReviewCount),
      sub: 'Approved student reviews',
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="group flex items-center gap-4 rounded-[22px] border border-white bg-white/80 px-6 py-5 shadow-[0_20px_50px_-30px_rgb(15_23_42/0.35)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(70_110_180/0.4)]"
        >
          <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#8DB9F0] to-[#b3cdf4] text-[#16233f] shadow-[0_12px_24px_-12px_rgb(70_110_180/0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
            <Star className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-medium text-ink-subtle">
              {item.label}
            </p>
            <p className="mt-0.5 text-xl font-bold text-ink">{item.value}</p>
            <p className="text-xs text-ink-muted">{item.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FeedBrowser({ initial }: { initial: TestimonialsFeed | null }) {
  const [filter, setFilter] = useState<TestimonialFilter>('all');
  const [reviews, setReviews] = useState<TestimonialReview[]>(initial?.reviews ?? []);
  const [summary, setSummary] = useState<TestimonialsSummary | null>(initial?.summary ?? null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initial?.pagination.totalPages ?? 1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(initial ? null : 'Failed to load reviews.');

  const load = useCallback(async (source: TestimonialFilter, targetPage: number, append: boolean) => {
    if (append) setLoadingMore(true);
    else setLoading(true);
    setError(null);
    try {
      const data = await fetchFeed(source, targetPage);
      setReviews((prev) => (append ? [...prev, ...data.reviews] : data.reviews));
      setSummary(data.summary);
      setPage(data.pagination.page);
      setTotalPages(data.pagination.totalPages);
    } catch {
      setError('Unable to load reviews right now. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  const changeFilter = (source: TestimonialFilter) => {
    if (source === filter) return;
    setFilter(source);
    setReviews([]);
    setPage(1);
    setTotalPages(1);
    void load(source, 1, false);
  };

  const loadMore = () => void load(filter, page + 1, true);
  const retry = () => void load(filter, page || 1, false);

  const hasMore = page < totalPages;

  return (
    <Section className="relative overflow-hidden bg-canvas pt-12">
      <Container>
        {summary ? <SummaryBar summary={summary} /> : null}

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Review source filter">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => changeFilter(f.value)}
              className={cn(
                'rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB9F0]/60',
                filter === f.value
                  ? 'bg-linear-to-r from-[#8DB9F0] via-[#b7c8f3] to-[#F5B69E] text-[#16233f] shadow-[0_14px_30px_-12px_rgb(70_110_180/0.8)]'
                  : 'border border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-[#8DB9F0] hover:text-slate-950'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* States */}
        {error ? (
          <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line bg-surface-2/40 px-6 py-10 text-center">
            <p className="text-sm text-ink-muted">{error}</p>
            <Button variant="secondary" onClick={retry}>
              <RefreshCw className="size-4" aria-hidden />
              Retry
            </Button>
          </div>
        ) : loading && reviews.length === 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading reviews">
            {Array.from({ length: 6 }).map((_, i) => (
              <ReviewCardSkeleton key={i} />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface-2/40 px-6 py-10 text-center">
            <p className="text-sm text-ink-muted">
              {filter === 'google'
                ? 'No Google reviews are available yet.'
                : filter === 'skillbee'
                  ? 'No SkillBee student reviews have been approved yet.'
                  : 'No reviews match the selected filter yet.'}
            </p>
          </div>
        ) : (
          <>
            <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {reviews.map((review, i) => (
                  <ReviewCardAnimated key={`${review.source}-${review.id}`} review={review} index={i % 6} />
                ))}
              </AnimatePresence>
            </motion.div>

            {hasMore ? (
              <div className="mt-8 flex justify-center">
                <Button variant="secondary" size="lg" onClick={loadMore} disabled={loadingMore}>
                  {loadingMore ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <ArrowRight className="size-4" aria-hidden />
                  )}
                  {loadingMore ? 'Loading…' : 'Load More Reviews'}
                </Button>
              </div>
            ) : null}
          </>
        )}
      </Container>
    </Section>
  );
}
