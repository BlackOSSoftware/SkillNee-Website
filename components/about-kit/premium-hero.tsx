'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { EASE_OUT_EXPO } from '@/lib/motion';
import { AnimatedTitle, Float } from './motion';
import { DarkBackdrop, Kicker } from './primitives';

interface PremiumHeroProps {
  eyebrow: string;
  /** Wrap words in `*` for the accent gradient. */
  title: string;
  description: string;
  note?: string;
  breadcrumb: string;
  actions?: ReactNode;
  chips?: ReactNode;
  image?: { src: string; alt: string };
  badge?: { title: string; subtitle: string };
  topBadge?: ReactNode;
  aside?: ReactNode;
  /** Middle breadcrumb; defaults to About Us. Pass `null` to link straight from Home. */
  parent?: { label: string; href: string } | null;
}

export function PremiumHero({ eyebrow, title, description, note, breadcrumb, actions, chips, image, badge, topBadge, aside, parent }: PremiumHeroProps) {
  const parentCrumb = parent === undefined ? (breadcrumb === 'About Us' ? null : { label: 'About Us', href: '/about' }) : parent;
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 50]);

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.8, delay, ease: EASE_OUT_EXPO },
  });

  return (
    <section ref={ref} className="nav-aurora relative isolate -mt-[68px] overflow-hidden pt-[68px] text-white sm:-mt-[80px] sm:pt-[80px]">
      <DarkBackdrop />
      {!reduceMotion ? (
        <>
          <motion.div
            className="pointer-events-none absolute left-[8%] top-[18%] size-72 rounded-full bg-[#8DB9F0]/25 blur-[90px]"
            animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />
          <motion.div
            className="pointer-events-none absolute bottom-[5%] right-[12%] size-80 rounded-full bg-[#F5B69E]/20 blur-[100px]"
            animate={{ x: [0, -50, 0], y: [0, -40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />
        </>
      ) : null}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-14 pt-6 sm:px-6 sm:pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:pb-16 lg:pt-10">
        <motion.div style={{ y: textY }}>
          <motion.nav {...rise(0)} aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            {parentCrumb ? (
              <>
                <Link href={parentCrumb.href} className="transition-colors hover:text-white">
                  {parentCrumb.label}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </>
            ) : null}
            <span className="text-white/85">{breadcrumb}</span>
          </motion.nav>

          <motion.div {...rise(0.08)} className="mt-4">
            <Kicker tone="dark">{eyebrow}</Kicker>
          </motion.div>

          <AnimatedTitle
            as="h1"
            immediate
            delay={0.15}
            text={title}
            className="mt-5 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
            accentClassName="bg-linear-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#F5B69E]"
          />

          <motion.p {...rise(0.45)} className="mt-4 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            {description}
          </motion.p>
          {note ? (
            <motion.p {...rise(0.55)} className="mt-3 max-w-xl text-sm leading-6 text-white/50 sm:text-[15px]">
              {note}
            </motion.p>
          ) : null}
          {actions ? (
            <motion.div {...rise(0.65)} className="mt-6 flex flex-wrap gap-3">
              {actions}
            </motion.div>
          ) : null}
          {chips ? (
            <motion.div {...rise(0.75)} className="mt-5 flex flex-wrap gap-2.5">
              {chips}
            </motion.div>
          ) : null}
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE_OUT_EXPO }}
          className="relative"
        >
          {image ? (
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-linear-to-br from-[#8DB9F0]/30 via-[#E9E8F8]/10 to-[#F5B69E]/25 blur-3xl" aria-hidden />
              <div className="relative rounded-[32px] bg-linear-to-br from-white/50 via-white/10 to-[#F5B69E]/45 p-[1.5px] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.8)]">
                <div className="relative overflow-hidden rounded-[30.5px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.src} alt={image.alt} width={1200} height={800} className="aspect-[4/3] w-full object-cover" />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-slate-950/50 via-transparent to-[#8DB9F0]/10" aria-hidden />
                </div>
              </div>
              {badge ? (
                <Float className="absolute -bottom-6 left-3 sm:-left-8" delay={0.4}>
                  <div className="rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl">
                    <p className="bg-linear-to-r from-[#8DB9F0] to-[#F5B69E] bg-clip-text text-lg font-extrabold text-transparent sm:text-xl">{badge.title}</p>
                    <p className="mt-0.5 text-xs text-white/60">{badge.subtitle}</p>
                  </div>
                </Float>
              ) : null}
              {topBadge ? (
                <Float className="absolute -top-5 right-3 sm:-right-6" delay={1.2} distance={8}>
                  {topBadge}
                </Float>
              ) : null}
            </div>
          ) : (
            aside
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function HeroChip({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-white/85 backdrop-blur-md">
      {icon}
      {children}
    </span>
  );
}

export function GlassBadge({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.7)] backdrop-blur-xl">
      <span className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-[#F5B69E] to-[#f9d3c3] text-[#5b2a16]">{icon}</span>
      <span>
        <span className="block text-sm font-bold text-white">{title}</span>
        {subtitle ? <span className="block text-[11px] text-white/60">{subtitle}</span> : null}
      </span>
    </div>
  );
}
