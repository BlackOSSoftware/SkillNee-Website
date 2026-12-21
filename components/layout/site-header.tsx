'use client';

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, GraduationCap, LogIn, Mail, Phone, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/brand/logo';
import { studentLoginUrl, studentRegisterUrl } from '@/lib/auth';
import { cn } from '@/lib/cn';
import type { CourseCategory } from '@/lib/courses';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { NavbarService } from '@/lib/services';
import { PRIMARY_NAV, navIconForHref, type NavItem } from '@/lib/site';

function pathOnly(href: string) {
  return href.split('?')[0];
}

function isActive(pathname: string, item: NavItem) {
  const href = pathOnly(item.href);
  const self = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  if (self) return true;
  return (item.children ?? []).some((child) => {
    const childHref = pathOnly(child.href);
    return childHref !== '/' && (pathname === childHref || pathname.startsWith(`${childHref}/`));
  });
}

interface Promo {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
}

const PROMOS: Record<string, Promo> = {
  '/about': {
    eyebrow: 'Teach with us',
    title: 'Become an Instructor',
    body: 'Share your expertise with learners across India and grow your personal brand.',
    cta: 'Apply now',
    href: '/instructors',
  },
  '/courses': {
    eyebrow: 'Start today',
    title: 'Explore every course',
    body: 'Industry-ready programs with certificates, live mentors and lifetime access.',
    cta: 'Browse courses',
    href: '/courses',
  },
};

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT_EXPO } },
};

/* ---------------------------------------------------------------- brand */

function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" onClick={onNavigate} aria-label="SkillBee home" className="group flex min-w-0 shrink-0 items-center gap-2 rounded-full py-1 pl-0.5 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB9F0]/60 sm:gap-2.5 sm:pl-1 sm:pr-3">
      <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_-6px_rgb(14_116_144/0.55)] ring-1 ring-black/5 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105 sm:size-10">
        <BrandMark size={26} priority />
      </span>
      <span className="min-w-0 leading-none">
        <span className="block bg-linear-to-r from-[#0b6391] via-[#1592ca] to-[#22b4e3] bg-clip-text text-[15.5px] font-extrabold tracking-tight text-transparent sm:text-[17px]">SkillBee</span>
        <span className="mt-0.5 block truncate text-[7.5px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:mt-1 sm:text-[9px] sm:tracking-[0.22em] lg:hidden xl:block">Sound · Successful · Solution</span>
      </span>
    </Link>
  );
}

/* ----------------------------------------------------------- mega panel */

function MegaPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const children = item.children ?? [];
  const promo = PROMOS[item.href];
  const isServices = item.href === '/services';

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-2.5 shadow-[0_30px_80px_-24px_rgb(15_23_42/0.35),0_10px_30px_-12px_rgb(15_23_42/0.18)] backdrop-blur-2xl backdrop-saturate-150',
        isServices ? 'w-[640px]' : promo ? 'w-[600px]' : 'w-80'
      )}
    >
      <div className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-[#8DB9F0]/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 -left-16 size-52 rounded-full bg-[#F5B69E]/20 blur-3xl" aria-hidden />

      <div className={cn('relative grid gap-2', promo && 'grid-cols-[minmax(0,1fr)_212px]')}>
        <div className="min-w-0">
          {isServices ? (
            <div className="flex items-center justify-between px-3 pb-2 pt-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Our services</p>
              <Link href="/services" onClick={onNavigate} className="group inline-flex items-center gap-1 text-xs font-semibold text-[#2f5a94] hover:text-[#16233f]">
                View all
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          ) : null}
          <motion.ul
            variants={listVariants}
            initial="hidden"
            animate="show"
            className={cn('grid gap-0.5', isServices && 'max-h-[min(60vh,420px)] grid-cols-2 overflow-y-auto overscroll-contain pr-1')}
          >
            {children.map((child) => {
              const Icon = child.icon ?? navIconForHref(child.href) ?? Sparkles;
              return (
                <motion.li key={child.href} variants={itemVariants}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className="group/item flex items-center gap-3 rounded-2xl p-2.5 transition-colors duration-200 hover:bg-white focus-visible:bg-white focus-visible:outline-none hover:shadow-[0_6px_20px_-10px_rgb(15_23_42/0.25)]"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#E9E8F8] to-[#eef4fd] text-[#2f5a94] ring-1 ring-inset ring-[#8DB9F0]/30 transition-all duration-300 group-hover/item:from-[#8DB9F0] group-hover/item:to-[#F5B69E] group-hover/item:text-[#16233f] group-hover/item:ring-transparent group-hover/item:shadow-[0_8px_18px_-8px_rgb(70_110_180/0.7)]">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                        <span className="truncate">{child.label}</span>
                        <ArrowRight className="size-3.5 shrink-0 -translate-x-1 text-[#3b6db3] opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" aria-hidden />
                      </span>
                      {child.description ? <span className="mt-0.5 block truncate text-xs text-slate-500">{child.description}</span> : null}
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        {promo ? (
          <Link
            href={promo.href}
            onClick={onNavigate}
            className="nav-aurora group/promo relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 text-white shadow-[0_16px_40px_-18px_rgb(30_58_138/0.8)]"
          >
            <span className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-[#8DB9F0]/30 blur-2xl transition-transform duration-700 group-hover/promo:scale-125" aria-hidden />
            <span className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8DB9F0] ring-1 ring-inset ring-white/15">
                <Sparkles className="size-3" aria-hidden />
                {promo.eyebrow}
              </span>
              <span className="mt-3 block text-base font-bold leading-snug">{promo.title}</span>
              <span className="mt-1.5 block text-xs leading-relaxed text-white/70">{promo.body}</span>
            </span>
            <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8DB9F0] transition-colors group-hover/promo:text-white">
              {promo.cta}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/promo:-translate-y-0.5 group-hover/promo:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- mobile sheet */

function MobileSheet({
  items,
  pathname,
  contact,
  onClose,
}: {
  items: NavItem[];
  pathname: string;
  contact?: { phone?: string; email?: string };
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <motion.div className="fixed inset-0 z-50 lg:hidden" initial="closed" animate="open" exit="closed">
      <motion.button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
        variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
        transition={{ duration: 0.3 }}
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        variants={{ open: { x: 0 }, closed: { x: '100%' } }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 34 }}
        className="absolute inset-y-0 right-0 flex w-[min(90vw,400px)] flex-col border-l border-white/60 bg-white/85 shadow-[-30px_0_80px_-30px_rgb(15_23_42/0.45)] backdrop-blur-2xl backdrop-saturate-150"
      >
        <div className="pointer-events-none absolute -right-24 top-20 size-64 rounded-full bg-[#8DB9F0]/25 blur-3xl" aria-hidden />
        <div className="relative flex items-center justify-between border-b border-slate-200/70 px-4 py-3">
          <Brand onNavigate={onClose} />
          <button
            type="button"
            onClick={onClose}
            className="flex size-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm ring-1 ring-black/5 transition hover:rotate-90 hover:text-slate-950"
            aria-label="Close menu"
          >
            <span className="relative block size-4" aria-hidden>
              <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
              <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
            </span>
          </button>
        </div>

        <motion.nav
          className="relative flex-1 overflow-y-auto overscroll-contain px-3 py-4"
          aria-label="Mobile navigation"
          variants={{ open: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } }, closed: {} }}
        >
          {items.map((item) => {
            const active = isActive(pathname, item);
            const Icon = item.icon ?? navIconForHref(item.href) ?? Sparkles;
            const hasChildren = Boolean(item.children?.length);
            const isOpen = expanded === item.href;
            return (
              <motion.div key={item.href} variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: 24 } }} transition={{ duration: 0.35, ease: EASE_OUT_EXPO }} className="mb-1">
                <div className={cn('flex items-center rounded-2xl transition-colors', active ? 'bg-white shadow-[0_6px_20px_-12px_rgb(15_23_42/0.35)] ring-1 ring-black/5' : 'hover:bg-white/70')}>
                  <Link href={item.href} onClick={onClose} aria-current={active ? 'page' : undefined} className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3">
                    <span
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                        active ? 'bg-linear-to-br from-[#8DB9F0] to-[#b3cdf4] text-[#16233f] shadow-[0_8px_18px_-8px_rgb(70_110_180/0.7)]' : 'bg-[#E9E8F8] text-[#2f5a94]'
                      )}
                    >
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className={cn('truncate text-[15px] font-semibold', active ? 'text-slate-950' : 'text-slate-700')}>{item.label}</span>
                  </Link>
                  {hasChildren ? (
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : item.href)}
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${item.label}`}
                      className="mr-1.5 flex size-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                      <ChevronDown className={cn('size-4 transition-transform duration-300', isOpen && 'rotate-180')} aria-hidden />
                    </button>
                  ) : null}
                </div>
                <AnimatePresence initial={false}>
                  {hasChildren && isOpen ? (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      className="ml-7 overflow-hidden border-l border-sky-200/80 pl-3"
                    >
                      {item.children!.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="mt-1 block rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-950"
                          >
                            {child.label}
                            {child.description ? <span className="block text-xs font-normal text-slate-400">{child.description}</span> : null}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}

          <motion.div variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: 0, y: 12 } }} className="mt-4">
            <Link href="/instructors" onClick={onClose} className="nav-aurora group relative flex items-center justify-between overflow-hidden rounded-2xl px-4 py-3.5 text-white">
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8DB9F0]">Teach with us</span>
                <span className="block text-sm font-semibold">Become an Instructor</span>
              </span>
              <ArrowUpRight className="size-5 text-[#8DB9F0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </motion.div>
        </motion.nav>

        <div className="relative space-y-3 border-t border-slate-200/70 bg-white/60 px-4 py-4">
          {contact?.phone || contact?.email ? (
            <div className="flex flex-wrap gap-2 text-xs">
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-medium text-slate-700 ring-1 ring-black/5">
                  <Phone className="size-3.5 text-[#3b6db3]" aria-hidden />
                  {contact.phone}
                </a>
              ) : null}
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-medium text-slate-700 ring-1 ring-black/5">
                  <Mail className="size-3.5 text-amber-500" aria-hidden />
                  {contact.email}
                </a>
              ) : null}
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-2">
            <a
              href={studentLoginUrl}
              className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2 text-[13px] font-semibold text-slate-800 ring-1 ring-slate-200 transition hover:ring-slate-300 sm:h-11 sm:gap-2 sm:text-sm"
            >
              <LogIn className="size-3.5 shrink-0 sm:size-4" aria-hidden />
              Log in
            </a>
            <a
              href={studentRegisterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-shine relative inline-flex h-10 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-linear-to-r from-[#8DB9F0] via-[#b7c8f3] to-[#F5B69E] px-2 text-[13px] font-semibold text-[#16233f] shadow-[0_10px_24px_-10px_rgb(70_110_180/0.8)] sm:h-11 sm:gap-2 sm:text-sm"
            >
              Get started
              <ArrowRight className="size-3.5 shrink-0 sm:size-4" aria-hidden />
            </a>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}

/* --------------------------------------------------------------- header */

export function SiteHeader({
  categories = [],
  services = [],
  contact,
}: {
  categories?: CourseCategory[];
  services?: NavbarService[];
  contact?: { phone?: string; email?: string };
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<number | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const navItems = PRIMARY_NAV.map((item) => {
    if (item.href !== '/services') return item;
    const children =
      services.length > 0
        ? services.map((s) => ({ label: s.title, href: s.href }))
        : categories.map((c) => ({ label: c.name, href: `/services/${c.slug}` }));
    return { ...item, children };
  });

  const activeHref = navItems.find((item) => isActive(pathname, item))?.href ?? null;
  const highlight = hovered ?? activeHref;

  const openNow = (href: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(href);
  };
  const closeSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className={cn(
          'pointer-events-auto relative mx-auto max-w-7xl rounded-[22px] p-px transition-[box-shadow,background-color] duration-500',
          'bg-linear-to-br from-white via-white/40 to-sky-200/60',
          scrolled
            ? 'shadow-[0_18px_50px_-20px_rgb(15_23_42/0.35),0_4px_14px_-6px_rgb(15_23_42/0.12)]'
            : 'shadow-[0_10px_34px_-22px_rgb(15_23_42/0.3)]'
        )}
      >
        <div
          className={cn(
            'relative rounded-[21px] backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-500',
            scrolled ? 'bg-white/80' : 'bg-white/60'
          )}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[21px]" aria-hidden>
            <div className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent" />
            <div className="absolute -left-10 -top-16 size-40 rounded-full bg-sky-200/40 blur-3xl" />
            <div className="absolute -right-10 -bottom-20 size-44 rounded-full bg-indigo-200/30 blur-3xl" />
            <motion.div style={{ scaleX: progress }} className="absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-linear-to-r from-[#8DB9F0] via-[#b9b4ea] to-[#F5B69E]" />
          </div>

          <div className={cn('relative flex items-center justify-between gap-2 px-2 transition-[height] duration-500 sm:gap-3 sm:px-3', scrolled ? 'h-[56px] sm:h-[60px]' : 'h-[60px] sm:h-[68px]')}>
            <Brand />

            <nav className="hidden items-center lg:flex" aria-label="Primary navigation" onMouseLeave={() => setHovered(null)}>
              <ul className="flex items-center gap-0.5 rounded-full bg-slate-900/[0.035] p-1 ring-1 ring-inset ring-slate-900/[0.04]">
                {navItems.map((item) => {
                  const active = item.href === activeHref;
                  const hasChildren = Boolean(item.children?.length);
                  const menuOpen = openMenu === item.href;
                  return (
                    <li
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => {
                        setHovered(item.href);
                        if (hasChildren) openNow(item.href);
                        else setOpenMenu(null);
                      }}
                      onMouseLeave={() => hasChildren && closeSoon()}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        aria-haspopup={hasChildren ? 'true' : undefined}
                        aria-expanded={hasChildren ? menuOpen : undefined}
                        onFocus={() => {
                          setHovered(item.href);
                          if (hasChildren) openNow(item.href);
                        }}
                        className={cn(
                          'relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold outline-none transition-colors duration-300 xl:px-4 xl:text-[13.5px]',
                          'focus-visible:ring-2 focus-visible:ring-[#8DB9F0]/60',
                          highlight === item.href || active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950'
                        )}
                      >
                        {highlight === item.href ? (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded-full bg-white shadow-[0_6px_18px_-8px_rgb(15_23_42/0.35)] ring-1 ring-black/[0.04]"
                            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                          />
                        ) : null}
                        <span className="relative">{item.label}</span>
                        {hasChildren ? (
                          <ChevronDown className={cn('relative size-3.5 text-slate-400 transition-transform duration-300', menuOpen && 'rotate-180 text-[#3b6db3]')} aria-hidden />
                        ) : null}
                        {active ? (
                          <motion.span
                            layoutId="nav-active-dot"
                            className="absolute -bottom-[3px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-linear-to-r from-[#8DB9F0] to-[#F5B69E]"
                          />
                        ) : null}
                      </Link>

                      <AnimatePresence>
                        {hasChildren && menuOpen ? (
                          <motion.div
                            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97, filter: 'blur(6px)' }}
                            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98, filter: 'blur(4px)' }}
                            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
                            style={{ transformOrigin: 'top center' }}
                            onMouseEnter={() => openNow(item.href)}
                          >
                            <MegaPanel item={item} onNavigate={() => setOpenMenu(null)} />
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={studentLoginUrl}
                aria-label="Log in"
                className="group hidden h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[13.5px] lg:px-2 xl:px-4 font-semibold text-slate-700 transition-all duration-300 hover:bg-white hover:text-slate-950 hover:shadow-[0_6px_18px_-10px_rgb(15_23_42/0.4)] sm:inline-flex"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-slate-900/[0.05] transition-colors group-hover:bg-sky-100 group-hover:text-[#2f5a94]">
                  <LogIn className="size-3.5" aria-hidden />
                </span>
                <span className="lg:hidden xl:inline">Log in</span>
              </a>
              <a
                href={studentRegisterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-shine group relative hidden h-10 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-linear-to-r from-[#8DB9F0] via-[#b7c8f3] to-[#F5B69E] pl-4 pr-1.5 text-[13.5px] font-semibold text-[#16233f] shadow-[0_10px_24px_-10px_rgb(70_110_180/0.85)] transition-all duration-300 hover:-translate-y-px hover:shadow-[0_14px_30px_-10px_rgb(70_110_180/0.9)] sm:inline-flex"
              >
                <GraduationCap className="size-4" aria-hidden />
                Get started
                <span className="flex size-7 items-center justify-center rounded-full bg-white/20 ring-1 ring-inset ring-white/30 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-label="Open menu"
                className="group flex size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_6px_18px_-10px_rgb(15_23_42/0.45)] ring-1 ring-black/5 transition active:scale-95 sm:size-11 lg:hidden"
              >
                <span className="flex w-[18px] flex-col items-end gap-[5px]" aria-hidden>
                  <span className="h-0.5 w-full rounded-full bg-slate-800 transition-all duration-300 group-hover:w-3/4" />
                  <span className="h-0.5 w-3/4 rounded-full bg-slate-800 transition-all duration-300 group-hover:w-full" />
                  <span className="h-0.5 w-1/2 rounded-full bg-sky-600 transition-all duration-300 group-hover:w-full" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-auto">
        <AnimatePresence>
          {mobileOpen ? <MobileSheet items={navItems} pathname={pathname} contact={contact} onClose={() => setMobileOpen(false)} /> : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
