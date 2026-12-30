'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, Globe, GraduationCap, Layers, Star } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { mediaUrl } from '@/lib/media';
import type { CourseCardData } from '@/lib/courses';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';
import { formatDuration, LEVEL_LABELS, TYPE_LABELS } from './api-course-card-helpers';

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

export function CourseThumbnail({
  src,
  title,
  category,
  duration,
  level,
}: {
  src: string;
  title: string;
  category: string;
  duration: string;
  level: string;
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={title}
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-linear-to-br from-[#1c2340] via-[#253263] to-[#2563eb] p-4 text-white transition-transform duration-700 ease-out group-hover:scale-[1.03]">
      {/* Subtle decorative glow & dot grid */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-primary/35 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-8 -left-8 size-32 rounded-full bg-accent/25 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-3 top-3 size-16 bg-[radial-gradient(rgba(255,255,255,0.22)_1.2px,transparent_1.2px)] bg-size-[10px_10px]"
        aria-hidden
      />

      <div className="relative flex items-center gap-1.5">
        <span className="inline-flex size-6 items-center justify-center rounded-lg bg-white/15 text-primary ring-1 ring-white/20 backdrop-blur-sm">
          <GraduationCap className="size-3.5 text-white" aria-hidden />
        </span>
        <span className="truncate text-[11px] font-semibold tracking-wide text-white/80">
          {category || 'SkillBee Course'}
        </span>
      </div>

      <p className="relative line-clamp-3 text-sm font-extrabold leading-snug tracking-tight text-white sm:text-base">
        {title}
      </p>

      <div className="relative flex items-center justify-between gap-2">
        {duration || level ? (
          <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur-sm">
            {duration || level}
          </span>
        ) : (
          <span />
        )}
        <GraduationCap className="size-6 shrink-0 text-white/20" aria-hidden />
      </div>
    </div>
  );
}

export type ApiCourseCardVariant = 'grid' | 'horizontal';

export function ApiCourseCardView({
  course,
  className,
  index = 0,
  variant = 'grid',
}: {
  course: CourseCardData;
  className?: string;
  index?: number;
  variant?: ApiCourseCardVariant;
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
  // Started live batches need an application; upcoming ones are bought directly.
  const liveNeedsApplication =
    course.courseType === 'LIVE_SESSION' && course.enrollmentEligibility !== 'payment_required';

  const ctas = (
    <div className="relative z-10 flex flex-wrap items-center gap-2">
      {course.courseType === 'PRE_RECORDED' ? (
        <CtaLink href={detailHref} variant="secondary">
          Buy Now
        </CtaLink>
      ) : null}
      {course.courseType === 'LIVE_SESSION' && !liveNeedsApplication ? (
        <CtaLink href={applyHref} variant="secondary">
          Apply Now
        </CtaLink>
      ) : null}
      {isFree ? (
        <CtaLink href={detailHref} variant="primary">
          Enroll Now
        </CtaLink>
      ) : liveNeedsApplication ? (
        <CtaLink href={applyHref} variant="primary">
          {course.actionLabel || 'Apply Now'}
        </CtaLink>
      ) : (
        <CtaLink href={detailHref} variant="primary">
          {course.actionLabel === 'Buy Now' ? 'Buy Now' : course.actionLabel || 'Buy Now'}
        </CtaLink>
      )}
    </div>
  );

  const horizontalCard = (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-line/70 bg-surface p-3 shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-pop sm:flex-row',
        className
      )}
    >
      <Link
        href={detailHref}
        aria-label={`View ${course.title}`}
        className="absolute inset-0 z-[1] rounded-2xl"
      />

      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-linear-to-br from-primary/15 via-[#e9e8f8] to-[#f5b69e]/25 sm:aspect-auto sm:h-[220px] sm:w-[44%] sm:self-center">
        <CourseThumbnail
          key={image || course.id}
          src={image}
          title={course.title}
          category={category}
          duration={duration}
          level={level}
        />
        {isFree ? (
          <span className="absolute right-2 top-2 rounded-md bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
            FREE
          </span>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-1 pr-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {category ? (
            <Badge tone="primary" className="rounded-full! px-2.5! py-1! font-semibold!">
              {category}
            </Badge>
          ) : null}
          {typeLabel ? (
            <Badge
              tone={course.courseType === 'LIVE_SESSION' ? 'danger' : 'success'}
              className="gap-1.5 rounded-full! px-2.5! py-1! font-semibold!"
            >
              <span className="relative flex size-1.5" aria-hidden>
                {course.courseType === 'LIVE_SESSION' ? (
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
                ) : null}
                <span className="relative inline-flex size-1.5 rounded-full bg-current" />
              </span>
              {typeLabel}
            </Badge>
          ) : null}
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-base font-bold leading-snug tracking-tight text-ink transition-colors duration-300 group-hover:text-primary-strong sm:text-[17px]">
          {course.title}
        </h3>
        {course.shortDescription ? (
          <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink-muted">{course.shortDescription}</p>
        ) : null}

        {level || duration || language || rating ? (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-ink-subtle">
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
            {language ? (
              <span className="inline-flex items-center gap-1.5 uppercase">
                <Globe className="size-3.5" aria-hidden />
                {language}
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
        ) : null}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 pt-4">
          <PriceBlock course={course} />
          {ctas}
        </div>
      </div>
    </article>
  );

  const card = variant === 'horizontal' ? horizontalCard : (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white bg-white shadow-[0_18px_40px_-28px_rgb(30_41_80/0.55)] ring-1 ring-transparent transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(47_90_148/0.65)] hover:ring-[#8DB9F0]',
        className
      )}
    >
      <Link
        href={detailHref}
        aria-label={`View ${course.title}`}
        className="absolute inset-0 z-[1] rounded-[22px]"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-linear-to-br from-primary/15 via-[#e9e8f8] to-[#f5b69e]/25">
        <CourseThumbnail
          key={image || course.id}
          src={image}
          title={course.title}
          category={category}
          duration={duration}
          level={level}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex max-w-[80%] flex-wrap gap-1.5">
          {category ? (
            <span className="inline-flex max-w-full items-center gap-1 truncate rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm backdrop-blur">
              <GraduationCap className="size-3.5 shrink-0 text-[#2f5a94]" aria-hidden />
              <span className="truncate">{category}</span>
            </span>
          ) : null}
        </div>
        {typeLabel ? (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            {course.courseType === 'LIVE_SESSION' ? <span className="size-1.5 animate-pulse rounded-full bg-[#F5B69E]" aria-hidden /> : null}
            {typeLabel}
          </span>
        ) : null}
        {isFree ? (
          <span className="absolute right-3 top-3 rounded-md bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
            FREE
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-[#2f5a94]">
          {course.title}
        </h3>
        {course.shortDescription ? (
          <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-slate-600">{course.shortDescription}</p>
        ) : null}

        {/* Meta */}
        {(level || duration || language || rating) ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-slate-800">
            {duration ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E9E8F8] px-2.5 py-1">
                <Clock className="size-3.5 text-[#2f5a94]" aria-hidden />
                {duration}
              </span>
            ) : null}
            {level ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fdeee8] px-2.5 py-1">
                <Layers className="size-3.5 text-[#a8492b]" aria-hidden />
                {level}
              </span>
            ) : null}
            {language ? <span className="rounded-lg bg-[#eaf2fd] px-2.5 py-1 capitalize">{language}</span> : null}
            {rating ? (
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1">
                <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
                {rating}
                {reviews ? <span className="font-medium text-slate-500">({reviews})</span> : null}
              </span>
            ) : null}
          </div>
        ) : null}

        {/* Footer: price + CTA */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-[#E9E8F8] pt-4">
          <PriceBlock course={course} />
          {ctas}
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
