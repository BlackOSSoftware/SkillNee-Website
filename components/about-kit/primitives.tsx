import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';
import { AnimatedTitle, FadeIn } from './motion';

type Tone = 'light' | 'dark';

export function Kicker({ children, tone = 'light', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ring-1 ring-inset',
        tone === 'dark' ? 'bg-white/[0.06] text-[#8DB9F0] ring-white/15 backdrop-blur' : 'bg-white/80 text-[#2f5a94] shadow-sm ring-[#8DB9F0]/30',
        className
      )}
    >
      <Sparkles className="size-3" aria-hidden />
      {children}
    </span>
  );
}

/** Section heading; wrap words in `*` to give them the accent gradient. */
export function PremiumHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: Tone;
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <FadeIn y={12}>
          <Kicker tone={tone}>{eyebrow}</Kicker>
        </FadeIn>
      ) : null}
      <AnimatedTitle
        text={title}
        className={cn('mt-3 text-[1.85rem] font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.6rem]', tone === 'dark' ? 'text-white' : 'text-slate-950')}
        accentClassName={tone === 'dark' ? 'bg-linear-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#F5B69E]' : undefined}
      />
      {description ? (
        <FadeIn delay={0.15} y={16}>
          <div className={cn('mt-3 text-base leading-7 sm:text-[17px] sm:leading-8', tone === 'dark' ? 'text-white/75' : 'text-slate-700', centered && 'mx-auto max-w-2xl')}>
            {description}
          </div>
        </FadeIn>
      ) : null}
    </div>
  );
}

export function PremiumSection({
  children,
  className,
  tone = 'canvas',
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: 'canvas' | 'surface' | 'dark';
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden py-10 sm:py-12 lg:py-14',
        tone === 'dark' && 'nav-aurora text-white',
        tone === 'surface' && 'bg-white',
        tone === 'canvas' && 'bg-canvas',
        className
      )}
    >
      {tone === 'dark' ? <DarkBackdrop /> : <LightBackdrop />}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function DarkBackdrop() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-32 top-0 size-[28rem] rounded-full bg-[#8DB9F0]/20 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[26rem] rounded-full bg-[#F5B69E]/15 blur-[110px]" aria-hidden />
    </>
  );
}

function LightBackdrop() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgb(148 163 184 / 0.35) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black, transparent)',
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-[#8DB9F0]/25 blur-[100px]" aria-hidden />
    </>
  );
}

const linkVariants = {
  primary:
    'nav-shine bg-linear-to-r from-[#8DB9F0] via-[#b7c8f3] to-[#F5B69E] text-[#16233f] shadow-[0_14px_30px_-12px_rgb(70_110_180/0.75)] hover:shadow-[0_18px_36px_-12px_rgb(70_110_180/0.9)]',
  glass: 'border border-white/20 bg-white/[0.07] text-white backdrop-blur-md hover:border-white/35 hover:bg-white/[0.12]',
  outline: 'border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-[#8DB9F0] hover:text-slate-950',
  light: 'bg-white text-slate-900 shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)] hover:bg-[#E9E8F8]',
} as const;

export function PremiumLink({
  variant = 'primary',
  className,
  children,
  ...rest
}: Omit<ComponentProps<typeof Link>, 'className'> & { variant?: keyof typeof linkVariants; className?: string; children: ReactNode }) {
  return (
    <Link
      className={cn(
        'group/btn relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB9F0]/60 focus-visible:ring-offset-2',
        linkVariants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function IconTile({ children, tone = 'brand', className }: { children: ReactNode; tone?: 'brand' | 'accent' | 'emerald' | 'violet' | 'glass'; className?: string }) {
  const tones = {
    brand: 'from-[#8DB9F0] to-[#b3cdf4] text-[#16233f] shadow-[0_12px_24px_-12px_rgb(70_110_180/0.8)]',
    accent: 'from-[#F5B69E] to-[#f9d3c3] text-[#5b2a16] shadow-[0_12px_24px_-12px_rgb(214_120_84/0.6)]',
    emerald: 'from-[#E9E8F8] to-[#F5B69E] text-[#16233f] shadow-[0_12px_24px_-12px_rgb(214_120_84/0.5)]',
    violet: 'from-[#E9E8F8] to-[#cfd0f3] text-[#2b2f5c] shadow-[0_12px_24px_-12px_rgb(110_108_190/0.5)]',
    glass: 'from-white/15 to-white/5 text-[#8DB9F0] ring-1 ring-inset ring-white/15',
  } as const;
  return (
    <span
      className={cn(
        'relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br transition-transform duration-500 group-hover/spot:-rotate-6 group-hover/spot:scale-110',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Large dark call-to-action band. */
export function PremiumCta({ title, description, actions }: { title: string; description: string; actions: ReactNode }) {
  return (
    <section className="relative bg-canvas px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <FadeIn className="mx-auto max-w-6xl" y={40} scale={0.97}>
        <div className="nav-aurora relative overflow-hidden rounded-[28px] px-6 py-10 text-center text-white shadow-[0_50px_100px_-50px_rgb(30_58_138/0.9)] sm:px-12 sm:py-12">
          <DarkBackdrop />
          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-[#8DB9F0]/80 to-transparent" aria-hidden />
          <div className="relative">
            <AnimatedTitle
              text={title}
              className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.6rem]"
              accentClassName="bg-linear-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#F5B69E]"
            />
            <FadeIn delay={0.15} y={14}>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">{description}</p>
            </FadeIn>
            <FadeIn delay={0.25} y={14}>
              <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>
            </FadeIn>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
