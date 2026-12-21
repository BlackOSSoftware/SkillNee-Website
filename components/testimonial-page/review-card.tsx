'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { TestimonialReview } from '@/lib/testimonial-feed';

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

function Stars({ rating }: { rating: number | null }) {
  if (!rating || rating < 1) return null;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn('size-3.5', i < rating ? 'fill-amber-400 text-amber-400' : 'text-line')}
          aria-hidden
        />
      ))}
    </span>
  );
}

function Avatar({ review }: { review: TestimonialReview }) {
  if (review.authorProfileImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={review.authorProfileImage}
        alt=""
        width={44}
        height={44}
        loading="lazy"
        className="size-11 shrink-0 rounded-full border border-line/70 object-cover"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
      />
    );
  }
  return (
    <span
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
      aria-hidden
    >
      {initials(review.authorName) || '•'}
    </span>
  );
}

export function ReviewCard({ review }: { review: TestimonialReview }) {
  const [expanded, setExpanded] = useState(false);
  const text = review.reviewText?.trim() || '';
  const isLong = text.length > 320;
  const shown = isLong && !expanded ? `${text.slice(0, 320).trimEnd()}…` : text;

  return (
    <div className="group flex h-full flex-col rounded-[24px] border border-slate-200/80 bg-white/90 p-6 shadow-[0_12px_32px_-22px_rgb(15_23_42/0.3)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#8DB9F0]/70 hover:shadow-[0_30px_60px_-30px_rgb(70_110_180/0.35)]">
      <div className="flex items-start justify-between gap-3">
        <Quote className="size-6 text-primary/30" aria-hidden />
        <Stars rating={review.rating} />
      </div>

      {text ? (
        <p className="mt-3 flex-1 text-sm leading-6 text-ink">
          &ldquo;{shown}&rdquo;
          {isLong ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="ml-1.5 font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm"
            >
              {expanded ? 'Read less' : 'Read more'}
            </button>
          ) : null}
        </p>
      ) : (
        <p className="mt-3 flex-1 text-sm leading-6 text-ink">
          Rated {review.rating ?? '—'} out of 5.
        </p>
      )}

      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <Avatar review={review} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">{review.authorName}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold',
                review.source === 'GOOGLE'
                  ? 'bg-[#e8f0fe] text-[#1a73e8]'
                  : 'bg-primary/10 text-primary'
              )}
            >
              {review.source === 'GOOGLE' ? 'Google Review' : 'SkillBee Student Review'}
            </span>
            <time dateTime={review.publishedAt} className="text-xs text-ink-subtle">
              {new Date(review.publishedAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </time>
          </div>
        </div>
        {review.source === 'GOOGLE' && review.googleMapsReviewUrl ? (
          <a
            href={review.googleMapsReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${review.authorName}'s review on Google Maps`}
            className="shrink-0 text-ink-subtle transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm"
          >
            <ExternalLink className="size-4" aria-hidden />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function ReviewCardSkeleton() {
  return (
    <Card className="flex h-full flex-col p-6" aria-hidden>
      <div className="flex items-start justify-between gap-3">
        <div className="size-6 animate-pulse rounded bg-line/60" />
        <div className="h-4 w-24 animate-pulse rounded bg-line/60" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3.5 w-full animate-pulse rounded bg-line/50" />
        <div className="h-3.5 w-11/12 animate-pulse rounded bg-line/50" />
        <div className="h-3.5 w-4/5 animate-pulse rounded bg-line/50" />
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <div className="size-11 animate-pulse rounded-full bg-line/60" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-28 animate-pulse rounded bg-line/60" />
          <div className="h-3 w-20 animate-pulse rounded bg-line/50" />
        </div>
      </div>
    </Card>
  );
}

export function ReviewCardAnimated({ review, index }: { review: TestimonialReview; index: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3), ease: EASE_OUT_EXPO }}
      className="h-full"
    >
      <ReviewCard review={review} />
    </motion.div>
  );
}
