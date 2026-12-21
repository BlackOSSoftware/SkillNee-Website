'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, Flame, GraduationCap, Layers, MonitorPlay, Radio, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CourseThumbnail } from '@/components/ui/api-course-card-view';
import { formatDuration, LEVEL_LABELS } from '@/components/ui/api-course-card-helpers';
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

function ProgramCard({ course, index }: { course: CourseCardData; index: number }) {
  const reduceMotion = useReducedMotion();
  const category = course.categories?.[0]?.name || '';
  const duration = formatDuration(course.durationValue, course.durationUnit);
  const level = course.level ? LEVEL_LABELS[course.level] ?? course.level : '';
  const mode = course.courseType ? MODE_LABELS[course.courseType] ?? course.courseType : '';
  const isLive = course.courseType === 'LIVE_SESSION';
  const ModeIcon = isLive ? Radio : MonitorPlay;

  return (
    <motion.div
      className="h-full"
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: Math.min(index, 8) * 0.06, ease: EASE_OUT_EXPO }}
    >
      <Link
        href={`/courses/${course.slug}`}
        className="group relative block h-full rounded-[22px] bg-linear-to-br from-white via-white to-white p-px shadow-[0_18px_40px_-28px_rgb(30_41_80/0.55)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:from-[#8DB9F0] hover:via-[#E9E8F8] hover:to-[#F5B69E] hover:shadow-[0_30px_60px_-30px_rgb(47_90_148/0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB9F0]"
      >
        <div className="flex h-full flex-col overflow-hidden rounded-[21px] bg-white">
          <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#E9E8F8]">
            <CourseThumbnail
              key={mediaUrl(course.thumbnail) || course.id}
              src={mediaUrl(course.thumbnail)}
              title={course.title}
              category={category}
              duration={duration}
              level={level}
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/45 via-transparent to-transparent" aria-hidden />
            {category ? (
              <span className="absolute left-3 top-3 inline-flex max-w-[75%] items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm backdrop-blur">
                <GraduationCap className="size-3.5 shrink-0 text-[#2f5a94]" aria-hidden />
                <span className="truncate">{category}</span>
              </span>
            ) : null}
            {mode ? (
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                {isLive ? <span className="size-1.5 animate-pulse rounded-full bg-[#F5B69E]" aria-hidden /> : null}
                {mode}
              </span>
            ) : null}
            <span className="absolute right-3 top-3 flex size-9 translate-y-1 items-center justify-center rounded-full bg-white/95 text-slate-900 opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-snug text-slate-950 transition-colors group-hover:text-[#2f5a94]">
              {course.title}
            </h3>

            <dl className="mt-3 flex flex-wrap gap-1.5 text-[12px]">
              {duration ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#E9E8F8] px-2.5 py-1 font-semibold text-slate-800">
                  <Clock className="size-3.5 text-[#2f5a94]" aria-hidden />
                  <dt className="sr-only">Duration</dt>
                  <dd>{duration}</dd>
                </div>
              ) : null}
              {mode ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#eaf2fd] px-2.5 py-1 font-semibold text-slate-800">
                  <ModeIcon className="size-3.5 text-[#2f5a94]" aria-hidden />
                  <dt className="sr-only">Mode</dt>
                  <dd>{mode}</dd>
                </div>
              ) : null}
              {level ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#fdeee8] px-2.5 py-1 font-semibold text-slate-800">
                  <Layers className="size-3.5 text-[#a8492b]" aria-hidden />
                  <dt className="sr-only">Level</dt>
                  <dd>{level}</dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-auto pt-4">
              <span className="flex items-center justify-between rounded-xl bg-[#f3f2fc] px-3.5 py-2.5 text-sm font-bold text-slate-900 transition-colors duration-300 group-hover:bg-linear-to-r group-hover:from-[#8DB9F0] group-hover:to-[#F5B69E]">
                View Program
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function CategoryTab({
  active,
  label,
  count,
  icon,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  icon?: React.ReactNode;
  onClick: () => void;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'relative flex shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB9F0] lg:w-full lg:whitespace-normal',
        active ? 'text-[#16233f]' : 'bg-white/70 text-slate-700 ring-1 ring-[#d8d5ee] hover:text-slate-950 lg:bg-transparent lg:ring-0 lg:hover:bg-white/70'
      )}
    >
      {active ? (
        <motion.span
          layoutId="top-programs-active"
          className="absolute inset-0 rounded-xl bg-linear-to-r from-[#8DB9F0] via-[#b7c8f3] to-[#F5B69E] shadow-[0_10px_22px_-12px_rgb(70_110_180/0.8)]"
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
          aria-hidden
        />
      ) : null}
      <span className="relative flex items-center gap-2">
        {icon}
        {label}
      </span>
      <span
        className={cn(
          'relative inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-bold',
          active ? 'bg-white/70 text-[#16233f]' : 'bg-[#E9E8F8] text-slate-700'
        )}
      >
        {count}
      </span>
    </button>
  );
}

export function TopPrograms({ categories, courses }: { categories: CourseCategory[]; courses: CourseCardData[] }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(POPULAR);

  const { tabs, counts } = useMemo(() => {
    const map = new Map<string, number>();
    for (const course of courses) {
      for (const category of course.categories ?? []) {
        map.set(category.id, (map.get(category.id) ?? 0) + 1);
      }
    }
    return { tabs: categories.filter((category) => map.has(category.id)), counts: map };
  }, [categories, courses]);

  const visible = useMemo(() => {
    const list =
      active === POPULAR
        ? [...courses].sort((a, b) => popularityScore(b) - popularityScore(a))
        : courses.filter((course) => course.categories?.some((category) => category.id === active));
    return list.slice(0, MAX_CARDS);
  }, [active, courses]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
      <aside className="lg:sticky lg:top-24">
        <div className="lg:overflow-hidden lg:rounded-3xl lg:border lg:border-white lg:bg-white/60 lg:shadow-[0_24px_50px_-30px_rgb(30_41_80/0.45)] lg:backdrop-blur-xl">
          <div className="nav-aurora relative hidden overflow-hidden px-5 py-4 text-white lg:block">
            <div className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-[#F5B69E]/30 blur-2xl" aria-hidden />
            <p className="relative flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
              <Sparkles className="size-3.5 text-[#F5B69E]" aria-hidden />
              Browse by
            </p>
            <p className="relative mt-1 text-lg font-bold">Course Categories</p>
          </div>

          <div
            role="tablist"
            aria-label="Program categories"
            aria-orientation="vertical"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:p-3"
          >
            <CategoryTab
              active={active === POPULAR}
              label="Most Popular"
              count={courses.length}
              icon={<Flame className="size-4" aria-hidden />}
              onClick={() => setActive(POPULAR)}
            />
            {tabs.map((category) => (
              <CategoryTab
                key={category.id}
                active={active === category.id}
                label={category.name}
                count={counts.get(category.id) ?? 0}
                onClick={() => setActive(category.id)}
              />
            ))}
          </div>

          <div className="hidden border-t border-[#d8d5ee] p-3 lg:block">
            <Link
              href="/courses"
              className="group flex items-center justify-between rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1c2340]"
            >
              Browse All Programs
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
            {visible.length ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((course, i) => (
                  <ProgramCard key={course.id} course={course} index={i} />
                ))}
              </div>
            ) : (
              <EmptyState icon={GraduationCap} title="No programs available yet" description="Programs will appear here once they are published." />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex justify-center">
          <Link
            href="/courses"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#8DB9F0] bg-white px-7 text-[15px] font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgb(47_90_148/0.6)]"
          >
            View All Programs
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
