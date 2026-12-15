'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, Layers, Star } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { mediaUrl } from '@/lib/media';
import type { CourseCardData } from '@/lib/courses';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';
import { formatDuration, formatPrice, LEVEL_LABELS, TYPE_LABELS, typeBadgeTone } from './api-course-card-helpers';

function PriceBlock({ course }: { course: CourseCardData }) {
  const pricing = course.pricing;
  const isFree = course.courseType === 'FREE' || pricing?.type === 'free';
  if (isFree) {
    return <span className="text-base font-extrabold text-emerald-600">Free</span>;
  }
  const sale = pricing?.salePrice;
  const regular = pricing?.regularPrice;
  const display = sale ?? regular;
  if (display == null) {
    return <span className="text-base font-extrabold text-ink">{course.actionLabel || 'View'}</span>;
  }
  const currency = pricing?.currency || 'INR';
  const money = (amount: number) => {
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
    } catch {
      return `${currency} ${amount}`;
    }
  };
  const showStrike = regular != null && sale != null && regular > sale;
  return (
    <span className="flex items-baseline gap-2">
      <span className="text-lg font-extrabold tracking-tight text-ink">{money(display)}</span>
      {showStrike ? (
        <span className="text-xs font-medium text-ink-subtle line-through">{money(regular)}</span>
      ) : null}
    </span>
  );
}

function CtaLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant: 'primary' | 'secondary';
  children: React.ReactNode;
}) {
  return (
    <ButtonLink
      href={href}
      variant={variant}
      size="sm"
      className="group/cta h-9 shrink-0 px-4 text-xs"
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform duration-300 ease-out group-hover/cta:translate-x-0.5" aria-hidden />
    </ButtonLink>
  );
}

export function ApiCourseCardView({
  course,
  className,
  index = 0,
}: {
  course: CourseCardData;
  className?: string;
  index?: number;
}) {
  const reduceMotion = useReducedMotion();
  const image = mediaUrl(course.thumbnail);
  const category = course.categories?.[0]?.name || '';
  const typeLabel = course.courseType ? TYPE_LABELS[course.courseType] ?? course.courseType : '';
  const level = course.level ? LEVEL_LABELS[course.level] ?? course.level : '';
  const duration = formatDuration(course.durationValue, course.durationUnit);
  const language = course.language || '';
  const rating = course.rating?.averageRating ? Number(course.rating.averageRating).toFixed(1) : '';
  const reviews = course.rating?.approvedReviewCount ?? course.rating?.totalApprovedReviews ?? 0;
  const isFree = course.courseType === 'FREE' || course.pricing?.type === 'free';
  const detailHref = `/courses/${course.slug}`;
  const applyHref = `/form/?courseId=${encodeURIComponent(course.id)}`;

  const card = (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-surface shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-pop',
        className
      )}
    >
      <Link
        href={detailHref}
        aria-label={`View ${course.title}`}
        className="absolute inset-0 z-[1] rounded-2xl"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-linear-to-br from-primary/15 via-[#e9e8f8] to-[#f5b69e]/25">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={course.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="size-10 text-primary/40" aria-hidden />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-black/20 to-transparent" />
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
        <h3 className="text-base font-bold leading-snug tracking-tight text-ink transition-colors duration-300 group-hover:text-primary-strong">
          {course.title}
        </h3>
        {course.shortDescription ? (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-muted">{course.shortDescription}</p>
        ) : null}

        {/* Meta */}
        {(level || duration || language || rating) ? (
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
            {language ? <span className="capitalize">{language}</span> : null}
            {rating ? (
              <span className="inline-flex items-center gap-1.5">
                <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
                <span className="font-semibold text-ink">{rating}</span>
                {reviews ? <span>({reviews})</span> : null}
              </span>
            ) : null}
          </div>
        ) : null}

        {/* Footer: price + CTA */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-line/60 pt-4">
          <PriceBlock course={course} />
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            {course.courseType === 'PRE_RECORDED' ? (
              <CtaLink href={detailHref} variant="secondary">
                Buy Now
              </CtaLink>
            ) : null}
            {isFree ? (
              <CtaLink href={detailHref} variant="primary">
                Enroll Now
              </CtaLink>
            ) : (
              <CtaLink href={applyHref} variant="primary">
                {course.actionLabel === 'Buy Now' ? 'Apply Now' : course.actionLabel || 'Apply Now'}
              </CtaLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );

  if (reduceMotion) {
    return <div className={cn('h-full', className)}>{card}</div>;
  }

  return (
    <motion.div
      className={cn('h-full', className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: Math.min(index, 8) * 0.05 }}
    >
      {card}
    </motion.div>
  );
}
