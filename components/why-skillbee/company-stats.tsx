'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { BookOpen, Briefcase, CalendarDays, GraduationCap, Presentation, UserCheck, type LucideIcon } from 'lucide-react';
import { env } from '@/lib/env';
import type { CompanyStatistics } from '@/lib/company-statistics';

const STAT_ITEMS: { key: keyof Omit<CompanyStatistics, 'updatedAt'>; label: string; icon: LucideIcon }[] = [
  { key: 'yearsInBusiness', label: 'Years in Business', icon: CalendarDays },
  { key: 'students', label: 'Students', icon: GraduationCap },
  { key: 'placements', label: 'Placements', icon: Briefcase },
  { key: 'lecturers', label: 'Lecturers', icon: Presentation },
  { key: 'staff', label: 'Staff', icon: UserCheck },
  { key: 'courses', label: 'Courses', icon: BookOpen },
];

function formatNumber(value: number): string {
  return value.toLocaleString('en-IN');
}

function Counter({ value, started }: { value: number; started: boolean }) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!started) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value, reduceMotion]);

  return <>{formatNumber(display)}</>;
}

export function CompanyStats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [stats, setStats] = useState<CompanyStatistics | null>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${env.apiBaseUrl}/company-statistics`, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('stats fetch failed'))))
      .then((json: { data?: CompanyStatistics }) => {
        if (!cancelled && json.data) setStats(json.data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Graceful fallback: hide the whole strip if the API is unavailable.
  if (failed) return null;

  return (
    <div ref={ref} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {STAT_ITEMS.map((item) => (
        <div
          key={item.key}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-center backdrop-blur-sm"
        >
          <item.icon className="mx-auto size-5 text-brand-soft" aria-hidden />
          <p className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {loaded && stats ? <Counter value={stats[item.key]} started={inView} /> : <span className="inline-block h-9 w-16 animate-pulse rounded-md bg-white/15" aria-hidden />}
          </p>
          <p className="mt-2 text-sm font-medium text-white/60">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
