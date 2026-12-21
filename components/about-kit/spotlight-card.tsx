'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Card with a cursor-following glow and a gradient border that lights up on hover. */
export function SpotlightCard({
  children,
  className,
  tone = 'light',
  glow = 'rgb(141 185 240 / 0.3)',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        'group/spot relative h-full overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5',
        tone === 'dark'
          ? 'border border-white/10 bg-white/[0.04] backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.07]'
          : 'border border-slate-200/80 bg-white/80 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_12px_32px_-20px_rgb(15_23_42/0.25)] backdrop-blur-xl hover:border-[#8DB9F0]/70 hover:shadow-[0_30px_60px_-30px_rgb(30_64_175/0.35)]',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--sx, 50%) var(--sy, 0%), ${glow}, transparent 45%)` }}
        aria-hidden
      />
      <div
        className={cn(
          'pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100',
          tone === 'dark' ? 'via-[#8DB9F0]/70' : 'via-[#8DB9F0]'
        )}
        aria-hidden
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
