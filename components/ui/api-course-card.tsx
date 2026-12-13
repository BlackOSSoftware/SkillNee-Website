import { BookOpen, Clock, Layers, Star } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { mediaUrl } from '@/lib/media';
import type { CourseCardData } from '@/lib/courses';
import { cn } from '@/lib/cn';

export const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  all_levels: 'All levels',
};

export const TYPE_LABELS: Record<string, string> = {
  FREE: 'Free',
  PRE_RECORDED: 'Recorded',
  LIVE_SESSION: 'Live',
};

export function formatDuration(value?: number, unit?: string) {
  if (!value || !unit) return '';
  return `${value} ${unit}`;
}

export function formatPrice(course: CourseCardData) {
  const pricing = course.pricing;
  if (course.courseType === 'FREE' || pricing?.type === 'free') return 'Free';
  const amount = pricing?.salePrice ?? pricing?.regularPrice;
  if (amount == null) return course.actionLabel || 'View';
  const currency = pricing?.currency || 'INR';
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

function typeBadgeTone(courseType?: string) {
  if (courseType === 'FREE') return 'success' as const;
  if (courseType === 'LIVE_SESSION') return 'violet' as const;
  return 'info' as const;
}

export function ApiCourseCard({ course, className }: { course: CourseCardData; className?: string }) {
  const image = mediaUrl(course.thumbnail);
  const category = course.categories?.[0]?.name || '';
  const typeLabel = course.courseType ? TYPE_LABELS[course.courseType] ?? course.courseType : '';
  const level = course.level ? LEVEL_LABELS[course.level] ?? course.level : '';
  const duration = formatDuration(course.durationValue, course.durationUnit);
  const rating = course.rating?.averageRating ? Number(course.rating.averageRating).toFixed(1) : '';
  const reviews = course.rating?.approvedReviewCount ?? course.rating?.totalApprovedReviews ?? 0;
  const isFree = course.courseType === 'FREE' || course.pricing?.type === 'free';

  return (
    <Card className={cn('group relative flex h-full flex-col overflow-hidden rounded-2xl border-line/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-pop', className)}>
      <Link
        href={`/courses/${course.slug}`}
        aria-label={`View ${course.title}`}
        className="absolute inset-0 z-[1] rounded-2xl"
      />

      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-linear-to-br from-primary/15 via-[#e9e8f8] to-[#f5b69e]/25">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={course.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="size-10 text-primary/40" aria-hidden />
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {category ? <Badge tone="primary">{category}</Badge> : null}
          {typeLabel ? <Badge tone={typeBadgeTone(course.courseType)}>{typeLabel}</Badge> : null}
        </div>
        {isFree ? (
          <span className="absolute right-3 top-3 rounded-md bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
            FREE
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-primary-strong">
          {course.title}
        </h3>
        {course.shortDescription ? (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-muted">{course.shortDescription}</p>
        ) : null}

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-ink-subtle">
          {level ? (
            <span className="inline-flex items-center gap-1.5">
              <Layers className="size-3.5" aria-hidden />
              {level}
            </span>
          ) : null}
          {duration ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden />
              {duration}
            </span>
          ) : null}
          {rating ? (
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
              <span className="font-semibold text-ink">{rating}</span>
              {reviews ? <span>({reviews})</span> : null}
            </span>
          ) : null}
        </div>

        {/* Footer: price + CTA */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <span className={cn('text-base font-extrabold', isFree ? 'text-emerald-600' : 'text-ink')}>
            {formatPrice(course)}
          </span>
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            {course.courseType === 'PRE_RECORDED' ? (
              <ButtonLink href={`/courses/${course.slug}`} variant="secondary" size="sm">
                Buy Now
              </ButtonLink>
            ) : null}
            {isFree ? (
              <ButtonLink href={`/courses/${course.slug}`} variant="primary" size="sm">
                Enroll Now
              </ButtonLink>
            ) : (
              <ButtonLink href={`/form/?courseId=${encodeURIComponent(course.id)}`} variant="primary" size="sm">
                {course.actionLabel === 'Buy Now' ? 'Apply Now' : course.actionLabel || 'Apply Now'}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
