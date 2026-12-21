'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Flame,
  GraduationCap,
  Layers,
  MonitorPlay,
  Radio,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CourseThumbnail } from '@/components/ui/api-course-card-view';
import { formatDuration, LEVEL_LABELS } from '@/components/ui/api-course-card-helpers';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { cn } from '@/lib/cn';
import type { CourseCardData, CourseCategory } from '@/lib/courses';
import { mediaUrl } from '@/lib/media';
import { EASE_OUT_EXPO } from '@/lib/motion';

const POPULAR = 'popular';
const MAX_CARDS = 9;

const MODE_LABELS: Record<string, string> = {
  LIVE_SESSION: 'Live Online',
  PRE_RECORDED: 'Self-paced',
  FREE: 'Free',
};

function popularityScore(course: CourseCardData) {
  return (course.isFeatured ? 100 : 0) + (course.rating?.averageRating ?? 0);
}

function ProgramCard({ course }: { course: CourseCardData }) {
  const category = course.categories?.[0]?.name || '';
  const duration = formatDuration(course.durationValue, course.durationUnit);
  const level = course.level ? LEVEL_LABELS[course.level] ?? course.level : '';
  const mode = course.courseType ? MODE_LABELS[course.courseType] ?? course.courseType : '';
  const isLive = course.courseType === 'LIVE_SESSION';
  const ModeIcon = isLive ? Radio : MonitorPlay;
  const href = `/courses/${course.slug}`;

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-white shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:bg-surface"
    >
      {/* Top half: visual */}
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-surface-2">
        <CourseThumbnail
          key={mediaUrl(course.thumbnail) || course.id}
          src={mediaUrl(course.thumbnail)}
          title={course.title}
          category={category}
          duration={duration}
          level={level}
        />
        {category ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm backdrop-blur-sm">
            <GraduationCap className="size-3.5 text-primary" aria-hidden />
            <span className="max-w-[160px] truncate">{category}</span>
          </span>
        ) : null}
      </div>

      {/* Bottom half: crisp white content with icons */}
      <div className="flex flex-1 flex-col bg-white p-5 dark:bg-surface">
        <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-primary-strong">
          {course.title}
        </h3>

        <dl className="mt-4 space-y-2 text-[13px] text-ink-muted">
          {duration ? (
            <div className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-primary" aria-hidden />
              <dt className="font-semibold text-ink">Duration:</dt>
              <dd>{duration}</dd>
            </div>
          ) : null}
          {mode ? (
            <div className="flex items-center gap-2">
              <ModeIcon className="size-4 shrink-0 text-primary" aria-hidden />
              <dt className="font-semibold text-ink">Mode:</dt>
              <dd>{mode}</dd>
            </div>
          ) : null}
          {level ? (
            <div className="flex items-center gap-2">
              <Layers className="size-4 shrink-0 text-primary" aria-hidden />
              <dt className="font-semibold text-ink">Level:</dt>
              <dd>{level}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-auto pt-4">
          <span className="flex items-center justify-between border-t border-line/70 pt-3 text-sm font-bold text-primary-strong">
            View Program
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TopPrograms({
  categories,
  courses,
}: {
  categories: CourseCategory[];
  courses: CourseCardData[];
}) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(POPULAR);

  const tabs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const course of courses) {
      for (const category of course.categories ?? []) {
        counts.set(category.id, (counts.get(category.id) ?? 0) + 1);
      }
    }
    return categories.filter((category) => counts.has(category.id));
  }, [categories, courses]);

  const visible = useMemo(() => {
    const list =
      active === POPULAR
        ? [...courses].sort((a, b) => popularityScore(b) - popularityScore(a))
        : courses.filter((course) => course.categories?.some((category) => category.id === active));
    return list.slice(0, MAX_CARDS);
  }, [active, courses]);

  const tabClass = (isActive: boolean) =>
    cn(
      'flex w-full shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:whitespace-normal',
      isActive
        ? 'bg-linear-to-r from-[#a9c8f5] to-primary text-primary-fg shadow-[0_8px_18px_-10px_rgb(141_185_240/0.7)]'
        : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
    );

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
      {/* Category tabs — vertical on desktop, horizontal scroll on mobile */}
      <div className="flex flex-col">
        <div className="flex flex-1 flex-col justify-between lg:rounded-2xl lg:border lg:border-line/70 lg:bg-surface lg:p-3 lg:shadow-card">
          <div
            role="tablist"
            aria-label="Program categories"
            aria-orientation="vertical"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:p-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={active === POPULAR}
              onClick={() => setActive(POPULAR)}
              className={cn(tabClass(active === POPULAR), 'w-auto lg:w-full')}
            >
              <span className="flex items-center gap-2">
                <Flame className="size-4" aria-hidden />
                Most Popular
              </span>
              <ChevronRight className="hidden size-4 shrink-0 lg:block" aria-hidden />
            </button>
            {tabs.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active === category.id}
                onClick={() => setActive(category.id)}
                className={cn(tabClass(active === category.id), 'w-auto lg:w-full')}
              >
                <span>{category.name}</span>
                <ChevronRight className="hidden size-4 shrink-0 lg:block" aria-hidden />
              </button>
            ))}
          </div>

          <div className="hidden border-t border-line/70 pt-3 lg:mt-4 lg:block">
            <Link
              href="/courses"
              className="group flex items-center justify-between rounded-xl bg-surface-2/80 px-4 py-3 text-sm font-bold text-primary-strong transition-colors hover:bg-primary/15"
            >
              <span>Browse All Programs</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* Program grid */}
      <div className="min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            {visible.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((course) => (
                  <ProgramCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={GraduationCap}
                title="No programs available yet"
                description="Programs will appear here once they are published."
              />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/courses" variant="secondary" size="lg" className="group rounded-full! border-primary/40! px-8!">
            View All
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
