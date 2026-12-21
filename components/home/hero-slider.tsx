'use client';

import {
  ArrowRight,
  Award,
  BookOpen,
  ChartColumn,
  CirclePlay,
  Compass,
  GraduationCap,
  LayoutGrid,
  Sparkles,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/section';
import { studentRegisterUrl } from '@/lib/auth';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';

export interface HeroStats {
  courses: number;
  categories: number;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Tailwind object-position class used to keep the character framed in the arch. */
  imagePosition: string;
  icon: typeof Sparkles;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'career',
    eyebrow: 'Career Growth',
    heading: 'Build Skills Today.',
    highlight: 'Shape Your Career Tomorrow.',
    description:
      'Explore industry-focused courses and develop the skills that help you move confidently towards your career goals.',
    image: '/hero/professional-tablet.png',
    imageAlt: 'Confident professional holding a tablet',
    imagePosition: 'object-top',
    icon: GraduationCap,
  },
  {
    id: 'technology',
    eyebrow: 'Technology & AI',
    heading: 'Learn Future-Ready Skills',
    highlight: 'That Set You Apart.',
    description:
      'Discover AI, programming, data science and emerging technologies through practical learning experiences.',
    image: '/hero/tech-student.png',
    imageAlt: 'Friendly tech student holding a laptop',
    imagePosition: 'object-top',
    icon: Sparkles,
  },
  {
    id: 'clinical',
    eyebrow: 'Clinical Research',
    heading: 'Build Your Career in',
    highlight: 'Clinical Research.',
    description:
      'Learn clinical research, pharmacovigilance and life-science skills that top healthcare companies look for.',
    image: '/hero/clinical-researcher.png',
    imageAlt: 'Smiling clinical researcher holding a clipboard',
    imagePosition: 'object-top',
    icon: Award,
  },
  {
    id: 'professional',
    eyebrow: 'Professional Development',
    heading: 'Turn Your Potential Into',
    highlight: 'Professional Success.',
    description:
      'Upgrade your knowledge, strengthen your expertise and unlock exciting opportunities with SkillBee.',
    image: '/hero/business-presentation.png',
    imageAlt: 'Professional presenting business infographics',
    imagePosition: 'object-[30%_top]',
    icon: BookOpen,
  },
  {
    id: 'anywhere',
    eyebrow: 'Learn Anywhere',
    heading: 'Your Learning Journey.',
    highlight: 'Your Pace. Your Future.',
    description:
      'Access quality learning experiences, learn new skills and take the next step towards your ambitions.',
    image: '/hero/digital-marketing.png',
    imageAlt: 'Student showing digital marketing analytics on a phone',
    imagePosition: 'object-top',
    icon: Compass,
  },
];

const AUTOPLAY_MS = 5500;

const contentVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: 28,
    filter: 'blur(8px)',
    x: direction * 24,
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    x: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: -20,
    filter: 'blur(8px)',
    x: direction * -24,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO },
  }),
};

const staggerContainer = {
  hidden: {},
  show: { transition: { delayChildren: 0.1, staggerChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: EASE_OUT_EXPO },
  },
};

const TYPEWRITER_MS = 42;

/** Types the slide heading character-by-character; the highlight tail renders in primary. */
function TypewriterHeading({ slide, reduceMotion }: { slide: HeroSlide; reduceMotion: boolean | null }) {
  const fullText = `${slide.heading} ${slide.highlight}`;
  const highlightStart = slide.heading.length + 1;
  const [count, setCount] = useState(() => (reduceMotion ? fullText.length : 0));

  useEffect(() => {
    if (reduceMotion) {
      setCount(fullText.length);
      return;
    }
    setCount(0);
    const timer = setInterval(() => {
      setCount((current) => {
        if (current >= fullText.length) {
          clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, TYPEWRITER_MS);
    return () => clearInterval(timer);
  }, [fullText, reduceMotion]);

  const typed = fullText.slice(0, count);
  const normalPart = typed.slice(0, Math.min(count, highlightStart));
  const highlightPart = count > highlightStart ? typed.slice(highlightStart) : '';
  const typing = count < fullText.length;

  return (
    <span aria-label={fullText} className="relative block">
      {/* Invisible full text reserves the final layout — no reflow while typing */}
      <span aria-hidden className="invisible">
        {fullText}
      </span>
      <span aria-hidden className="absolute inset-0">
        <span>{normalPart}</span>
        {highlightPart ? <span className="text-primary">{highlightPart}</span> : null}
        {typing ? (
          <motion.span
            className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] rounded-full bg-primary align-baseline"
            animate={reduceMotion ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        ) : null}
      </span>
    </span>
  );
}

export function HeroSlider({ stats }: { stats: HeroStats }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = SLIDES.length;
  const slide = SLIDES[index];
  const SlideIcon = slide.icon;

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex((next + slideCount) % slideCount);
    },
    [index, slideCount]
  );

  const next = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  // Autoplay — paused on hover/focus and when reduced motion is preferred.
  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [next, isPaused, reduceMotion]);

  // Keyboard navigation.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') next();
      else if (event.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const statItems = [
    stats.courses > 0 ? { icon: BookOpen, value: `${stats.courses}+`, label: 'Courses' } : null,
    stats.categories > 0 ? { icon: LayoutGrid, value: `${stats.categories}+`, label: 'Categories' } : null,
    { icon: Award, value: 'Free & Premium', label: 'Learning Paths' },
  ].filter((item): item is { icon: typeof BookOpen; value: string; label: string } => item !== null);

  const float = (distance: number, duration: number, delay = 0) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const, delay },
        };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#E9E8F8] via-[#f4f3fb] to-white"
      aria-roledescription="carousel"
      aria-label="SkillBee hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Decorative background blobs */}
      <div
        className="pointer-events-none absolute -left-32 top-0 size-[480px] rounded-full bg-[#8DB9F0]/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 size-[420px] rounded-full bg-[#F5B69E]/20 blur-3xl"
        aria-hidden
      />

      {/* Bottom wave */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 70C240 20 480 110 720 80C960 50 1200 10 1440 60V120H0Z"
          className="fill-primary/15"
        />
        <path d="M0 95C300 60 560 120 840 100C1080 82 1260 70 1440 90V120H0Z" className="fill-canvas" />
      </svg>

      <Container className="relative pb-20 pt-10 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-[50fr_50fr] lg:gap-8">
          {/* ── LEFT: content ─────────────────────────────────── */}
          <div className="relative z-10 max-w-xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={slide.id}
                custom={direction}
                variants={contentVariants}
                initial={reduceMotion ? false : 'enter'}
                animate="center"
                exit={reduceMotion ? undefined : 'exit'}
                className="flex flex-col"
              >
                <motion.div
                  variants={staggerContainer}
                  initial={reduceMotion ? false : 'hidden'}
                  animate="show"
                  className="flex flex-col"
                >
                  <motion.div variants={staggerItem}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-surface/80 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur">
                      <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <SlideIcon className="size-4" aria-hidden />
                      </span>
                      <span className="text-sm font-bold text-ink">{slide.eyebrow}</span>
                    </span>
                  </motion.div>

                  <motion.h1
                    variants={staggerItem}
                    className="mt-6 text-[clamp(2.6rem,5vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink"
                  >
                    <TypewriterHeading key={slide.id} slide={slide} reduceMotion={reduceMotion} />
                  </motion.h1>

                  <motion.p
                    variants={staggerItem}
                    className="mt-5 max-w-lg text-base font-medium leading-7 text-ink-muted sm:text-lg sm:leading-8"
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    variants={staggerItem}
                    className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                  >
                    <ButtonLink
                      href={studentRegisterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="lg"
                      className="group h-13! rounded-full! px-8! text-base"
                    >
                      Start Learning for Free
                      <ArrowRight
                        className="size-5 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </ButtonLink>
                    <ButtonLink
                      href="/courses"
                      variant="secondary"
                      size="lg"
                      className="group h-13! rounded-full! border-primary/50! px-7! text-base"
                    >
                      <CirclePlay
                        className="size-5 text-primary transition-transform group-hover:scale-110"
                        aria-hidden
                      />
                      Explore Courses
                    </ButtonLink>
                  </motion.div>

                  <motion.div
                    variants={staggerItem}
                    className="mt-10 flex flex-wrap items-center gap-y-4"
                  >
                    {statItems.map(({ icon: StatIcon, value, label }, i) => (
                      <div
                        key={label}
                        className={cn(
                          'flex items-center gap-3 pr-6',
                          i > 0 && 'border-l border-line pl-6'
                        )}
                      >
                        <StatIcon className="size-7 shrink-0 text-primary" aria-hidden />
                        <div>
                          <p className="text-lg font-extrabold leading-tight text-ink">{value}</p>
                          <p className="text-xs font-semibold text-ink-subtle">{label}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Slider indicators */}
            <div className="mt-10 flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}: ${s.eyebrow}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    'h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                    i === index ? 'w-8 bg-primary' : 'w-2 bg-ink/20 hover:bg-ink/35'
                  )}
                />
              ))}
            </div>
          </div>

          {/* ── RIGHT: visual ─────────────────────────────────── */}
          <div className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-[540px]">
              {/* Layered circular backdrop */}
              <div
                className="absolute left-1/2 top-1/2 size-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15"
                aria-hidden
              />
              <motion.div
                className="absolute left-1/2 top-1/2 size-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-soft/70 to-primary/50"
                animate={reduceMotion ? undefined : { scale: [1, 1.04, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden
              />

              {/* Dot grids */}
              <div
                className="pointer-events-none absolute left-[18%] top-[4%] size-24 bg-[radial-gradient(var(--primary)_1.5px,transparent_1.5px)] bg-size-[14px_14px] opacity-70"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute right-0 top-[52%] size-20 bg-[radial-gradient(var(--primary)_1.5px,transparent_1.5px)] bg-size-[14px_14px] opacity-70"
                aria-hidden
              />

              {/* Image frame (arch) — all slides mounted, crossfade active one */}
              <div className="absolute bottom-0 left-1/2 h-[92%] w-[70%] -translate-x-1/2 overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-gradient-to-b from-surface to-surface-2 shadow-pop ring-4 ring-surface/80">
                {SLIDES.map((s, i) => (
                  <motion.div
                    key={s.id}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: i === index ? 1 : 0,
                      scale: i === index ? 1 : 1.05,
                      x: i === index ? 0 : direction * 48,
                    }}
                    transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                    aria-hidden={i !== index}
                  >
                    <Image
                      src={s.image}
                      alt={i === index ? s.imageAlt : ''}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1024px) 70vw, 36vw"
                      className={cn('object-cover', s.imagePosition)}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Floating cards */}
              <motion.div className="absolute left-0 top-[22%] sm:left-[2%]" {...float(10, 5)}>
                <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-surface/85 px-4 py-3 shadow-pop backdrop-blur-md">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-fg">
                    <CirclePlay className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm font-bold leading-tight text-ink">
                    Learn Anytime
                    <br />
                    Anywhere
                  </p>
                </div>
              </motion.div>

              <motion.div className="absolute right-0 top-[14%]" {...float(12, 6, 0.6)}>
                <div className="relative flex items-center gap-3 rounded-2xl border border-white/70 bg-surface/85 px-4 py-3 shadow-pop backdrop-blur-md">
                  <ChartColumn className="size-7 text-primary" aria-hidden />
                  <p className="text-sm font-bold leading-tight text-ink">
                    Track Your
                    <br />
                    Progress
                  </p>
                  <TrendingUp className="absolute -right-2 -top-3 size-5 text-success" aria-hidden />
                </div>
              </motion.div>

              <motion.div className="absolute bottom-[22%] left-0 sm:-left-[2%]" {...float(9, 5.5, 1.2)}>
                <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-surface/85 px-4 py-3 shadow-pop backdrop-blur-md">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent/35 text-ink">
                    <Trophy className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm font-bold leading-tight text-ink">
                    Achieve
                    <br />
                    Your Goals
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
