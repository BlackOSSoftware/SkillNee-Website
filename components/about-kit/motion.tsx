'use client';

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';

/** Splits `text` on `*` markers: odd segments render with the accent gradient. */
function segments(text: string) {
  return text.split('*').map((part, i) => ({ part, accent: i % 2 === 1 }));
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: '0.55em', filter: 'blur(8px)' },
  show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.75, ease: EASE_OUT_EXPO } },
};

export function AnimatedTitle({
  text,
  as = 'h2',
  className,
  accentClassName = 'bg-linear-to-r from-[#2f5f9e] via-[#4d5aa6] to-[#b5583a]',
  immediate = false,
  delay = 0,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  accentClassName?: string;
  immediate?: boolean;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-60px' } };

  return (
    <Tag
      className={cn('text-balance', className)}
      initial={reduceMotion ? false : 'hidden'}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: delay } } }}
    >
      {segments(text).map(({ part, accent }, si) =>
        part
          .split(/(\s+)/)
          .filter(Boolean)
          .map((word, wi) =>
            /^\s+$/.test(word) ? (
              <span key={`${si}-${wi}`}> </span>
            ) : (
              <motion.span
                key={`${si}-${wi}`}
                variants={wordVariants}
                className={cn('inline-block will-change-transform', accent && cn('bg-clip-text pb-[0.08em] text-transparent', accentClassName))}
              >
                {word}
              </motion.span>
            )
          )
      )}
    </Tag>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  scale = 1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y, x, scale, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.75, ease: EASE_OUT_EXPO } },
};

export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerParent} initial={reduceMotion ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerChild}>
      {children}
    </Tag>
  );
}

/** Gentle infinite float used for decorative badges. */
export function Float({ children, className, delay = 0, distance = 10 }: { children: ReactNode; className?: string; delay?: number; distance?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -distance, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

/** Image inside a gradient frame with a scroll-linked parallax. */
export function ImageFrame({
  src,
  alt,
  className,
  imgClassName,
  children,
  tone = 'light',
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  children?: ReactNode;
  tone?: 'light' | 'dark';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <div
        className={cn(
          'pointer-events-none absolute -inset-4 rounded-[36px] blur-2xl',
          tone === 'dark' ? 'bg-linear-to-br from-[#8DB9F0]/30 via-[#E9E8F8]/10 to-[#F5B69E]/25' : 'bg-linear-to-br from-[#8DB9F0]/45 via-[#E9E8F8]/60 to-[#F5B69E]/45'
        )}
        aria-hidden
      />
      <div
        className={cn(
          'relative rounded-[30px] p-[1.5px] shadow-[0_40px_80px_-40px_rgb(15_23_42/0.55)]',
          tone === 'dark' ? 'bg-linear-to-br from-white/50 via-white/10 to-[#F5B69E]/50' : 'bg-linear-to-br from-white via-[#E9E8F8] to-[#8DB9F0]'
        )}
      >
        <div className="relative overflow-hidden rounded-[28.5px]">
          <motion.div style={{ y }} className="scale-[1.14]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} width={1200} height={800} loading="lazy" className={cn('aspect-[4/3] h-full w-full object-cover', imgClassName)} />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/35 via-transparent to-transparent" aria-hidden />
        </div>
      </div>
      {children}
    </div>
  );
}
