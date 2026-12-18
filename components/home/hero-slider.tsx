'use client';

import { ArrowRight, BookOpen, Compass, GraduationCap, Sparkles } from 'lucide-react';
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
    image: '/hero/career-growth.jpg',
    imageAlt: 'Young professionals collaborating around a laptop',
    icon: GraduationCap,
  },
  {
    id: 'technology',
    eyebrow: 'Technology & AI',
    heading: 'Learn Future-Ready Skills',
    highlight: 'That Set You Apart.',
    description:
      'Discover AI, programming, data science and emerging technologies through practical learning experiences.',
    image: '/hero/technology-ai.jpg',
    imageAlt: 'Code displayed on a computer screen',
    icon: Sparkles,
  },
  {
    id: 'professional',
    eyebrow: 'Professional Development',
    heading: 'Turn Your Potential Into',
    highlight: 'Professional Success.',
    description:
      'Upgrade your knowledge, strengthen your expertise and unlock exciting opportunities with SkillBee.',
    image: '/hero/professional-dev.jpg',
    imageAlt: 'Professional taking notes and studying',
    icon: BookOpen,
  },
  {
    id: 'anywhere',
    eyebrow: 'Learn Anywhere',
    heading: 'Your Learning Journey.',
    highlight: 'Your Pace. Your Future.',
    description:
      'Access quality learning experiences, learn new skills and take the next step towards your ambitions.',
    image: '/hero/learn-anywhere.jpg',
    imageAlt: 'Student learning with a laptop',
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

  const hasStats = stats.courses > 0 || stats.categories > 0;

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
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 size-[360px] -translate-x-1/2 rounded-full bg-[#E9E8F8]/60 blur-3xl"
        aria-hidden
      />

      <Container className="relative py-10 sm:py-12 lg:py-14">
        <div className="grid items-center gap-12 lg:grid-cols-[48fr_52fr] lg:gap-10">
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
                  <motion.div variants={staggerItem} className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                      <SlideIcon className="size-5" aria-hidden />
                    </span>
                    <span className="text-sm font-bold text-ink">{slide.eyebrow}</span>
                  </motion.div>

                  <motion.h1
                    variants={staggerItem}
                    className="mt-5 text-[clamp(2.5rem,4.5vw,3.75rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink"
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
                      className="group h-12 px-7 text-base"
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
                      className="h-12 px-7 text-base"
                    >
                      Explore Courses
                    </ButtonLink>
                  </motion.div>

                  {hasStats ? (
                    <motion.div
                      variants={staggerItem}
                      className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line/70 pt-6"
                    >
                      {stats.courses > 0 ? (
                        <div>
                          <p className="text-2xl font-extrabold text-ink">{stats.courses}+</p>
                          <p className="text-xs font-semibold text-ink-subtle">Courses</p>
                        </div>
                      ) : null}
                      {stats.categories > 0 ? (
                        <div>
                          <p className="text-2xl font-extrabold text-ink">{stats.categories}+</p>
                          <p className="text-xs font-semibold text-ink-subtle">Categories</p>
                        </div>
                      ) : null}
                      <div>
                        <p className="text-2xl font-extrabold text-ink">Free &amp; Premium</p>
                        <p className="text-xs font-semibold text-ink-subtle">Learning Paths</p>
                      </div>
                    </motion.div>
                  ) : null}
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
            <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[560px] sm:aspect-[4/3] lg:max-w-none">
              {/* Abstract background shapes */}
              <motion.div
                className="absolute -left-6 -top-6 size-40 rounded-full bg-[#8DB9F0]/30 blur-2xl"
                animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden
              />
              <motion.div
                className="absolute -bottom-8 -right-6 size-48 rounded-full bg-[#F5B69E]/30 blur-2xl"
                animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                aria-hidden
              />
              <motion.div
                className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E9E8F8]/80 blur-3xl"
                animate={reduceMotion ? undefined : { scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden
              />

              {/* Image frame — all slides mounted, crossfade active one */}
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] shadow-pop ring-1 ring-line">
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
                      sizes="(max-width: 1024px) 90vw, 52vw"
                      className="object-cover"
                    />
                  </motion.div>
                ))}

                {/* Gradient overlay for depth */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c2340]/25 via-transparent to-transparent"
                  aria-hidden
                />
              </div>

              {/* Floating glass card */}
              <motion.div
                className="absolute -bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:w-64"
                animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="rounded-2xl border border-white/60 bg-white/70 p-4 shadow-pop backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                      <BookOpen className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">
                        {stats.courses > 0 ? `${stats.courses}+ Courses` : 'Quality Courses'}
                      </p>
                      <p className="text-xs text-ink-muted">Learn at your own pace</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative ring */}
              <div
                className="pointer-events-none absolute -right-4 -top-4 size-24 rounded-full border-2 border-primary/30"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -left-3 -bottom-3 size-16 rounded-full border-2 border-accent/40"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
