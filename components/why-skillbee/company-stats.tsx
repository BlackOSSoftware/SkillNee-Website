'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/lib/motion';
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
    if (reduceMotion) return;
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

  return <>{formatNumber(reduceMotion ? value : display)}</>;
}

export function CompanyStats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();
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
    <div ref={ref} className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {STAT_ITEMS.map((item, i) => (
        <motion.div
          key={item.key}
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: i * 0.07, ease: EASE_OUT_EXPO }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-6 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#8DB9F0]/30 hover:bg-white/[0.09]"
        >
          <span className="mx-auto flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-[#8DB9F0]/25 to-[#F5B69E]/20 text-[#8DB9F0] ring-1 ring-inset ring-white/10 transition-transform duration-500 group-hover:scale-110">
            <item.icon className="size-[18px]" aria-hidden />
          </span>
          <p className="mt-4 bg-linear-to-b from-white to-[#8DB9F0] bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            {loaded && stats ? <Counter value={stats[item.key]} started={inView} /> : <span className="inline-block h-9 w-16 animate-pulse rounded-md bg-white/15" aria-hidden />}
          </p>
          <p className="mt-2 text-[13px] font-medium text-white/60">{item.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
